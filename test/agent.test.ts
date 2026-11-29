import { describe, expect, test } from "bun:test";
import {
  AgentOperationError,
  type AgentRuntime,
  type AgentSubject,
  type Caller,
  type PluginContext,
  type Principal,
  type Session,
} from "@valethq/sdk";
import { registerAgent, subjectOf } from "../src/agent";

type Handler = (
  req: Request,
  ctx: {
    caller: Caller;
    principal: Principal | undefined;
    params: Record<string, string>;
    url: URL;
  },
) => Response | Promise<Response>;

const caller: Caller = {
  plugin: "core",
  actor: { principalId: "pri_owner", role: "owner", tags: ["web"] },
  authenticatedBy: "local-test-identity",
  credentialId: "local-test-identity:cred",
  verifiedLogin: true,
};
const principal: Principal = { id: "pri_owner", displayName: "Owner", role: "owner" };
const subject: AgentSubject = {
  actor: { principalId: "pri_owner", role: "owner", tags: ["web"] },
  authenticatedBy: "local-test-identity",
  credentialId: "local-test-identity:cred",
  verifiedLogin: true,
};

const session = (id: string, projectId = "prj_1"): Session => ({
  id,
  projectId,
  title: null,
  color: null,
  parentSessionId: null,
  status: "idle",
  settings: {},
  providerState: {},
  createdAt: 1,
  updatedAt: 1,
  lastMessageAt: null,
  lastResponseAt: null,
});

function setup(runtime?: AgentRuntime) {
  const routes = new Map<string, Handler>();
  const acls = new Map<string, { permission?: string; resource?: (req: Request) => unknown }>();
  const ctx = {
    scopes: { maybe: (name: string) => (name === "agent" ? runtime : undefined) },
    store: { sessions: { get: (id: string) => (id === "ses_1" ? session(id) : undefined) } },
    http: {
      route: (
        method: string,
        path: string,
        handler: Handler,
        acl?: { permission?: string; resource?: (req: Request) => unknown },
      ) => {
        routes.set(`${method} ${path}`, handler);
        acls.set(`${method} ${path}`, acl ?? {});
      },
    },
  } as unknown as PluginContext;
  registerAgent(ctx);
  const call = (key: string, path: string, params: Record<string, string> = {}, body?: string) => {
    const handler = routes.get(key);
    if (handler === undefined) throw new Error(`missing route ${key}`);
    return handler(new Request(`http://x${path}`, { method: key.split(" ")[0], body }), {
      caller,
      principal,
      params,
      url: new URL(`http://x${path}`),
    });
  };
  return { acls, call };
}

function runtime(calls: unknown[][]): AgentRuntime {
  const state = {
    compacting: false,
    pendingInputs: [{ inputId: "msg_2", delivery: "queue" as const }],
    pendingInteractions: [],
    model: { provider: "alternate-test", model: "m" },
  };
  return {
    models: async () => [{ provider: "alternate-test", label: "Alternate", models: [] }],
    state: async (id) => (id === "ses_1" ? state : undefined),
    cancel: async (id, opts) => {
      calls.push(["cancel", id, opts]);
      return { droppedInputIds: ["msg_2"], expiredInteractionIds: [] };
    },
    fork: async (id, opts) => {
      calls.push(["fork", id, opts]);
      return session("ses_2");
    },
    move: async (id, projectId, opts) => {
      calls.push(["move", id, projectId, opts]);
      return session(id, projectId);
    },
    compact: async (id, opts) => calls.push(["compact", id, opts]) as never,
    respond: async (id, interactionId, response, opts) => {
      calls.push(["respond", id, interactionId, response, opts]);
    },
  };
}

describe("agent proxy", () => {
  test("subject delegation strips the consuming plugin id", () => {
    expect(subjectOf(caller)).toEqual(subject);
    expect(subjectOf(caller)).not.toHaveProperty("plugin");
  });

  test("state, models, fork, move, compact, cancel and respond delegate through agent@1", async () => {
    const calls: unknown[][] = [];
    const { call } = setup(runtime(calls));
    expect((await call("GET /agent/models", "/plugins/valet-ui/agent/models")).status).toBe(200);
    expect(
      (
        await call("GET /agent/sessions/:id/state", "/plugins/valet-ui/agent/sessions/ses_1/state", {
          id: "ses_1",
        })
      ).status,
    ).toBe(200);
    expect(
      (
        await call(
          "POST /agent/sessions/:id/fork",
          "/plugins/valet-ui/agent/sessions/ses_1/fork",
          { id: "ses_1" },
          JSON.stringify({ at: "msg_1", projectId: "prj_2", title: "copy" }),
        )
      ).status,
    ).toBe(201);
    expect(
      (
        await call(
          "POST /agent/sessions/:id/move",
          "/plugins/valet-ui/agent/sessions/ses_1/move",
          { id: "ses_1" },
          JSON.stringify({ projectId: "prj_2" }),
        )
      ).status,
    ).toBe(200);
    expect(
      (
        await call(
          "POST /agent/sessions/:id/compact",
          "/plugins/valet-ui/agent/sessions/ses_1/compact",
          { id: "ses_1" },
          JSON.stringify({ instructions: "keep decisions" }),
        )
      ).status,
    ).toBe(200);
    expect(
      (
        await call(
          "POST /agent/sessions/:id/cancel",
          "/plugins/valet-ui/agent/sessions/ses_1/cancel",
          { id: "ses_1" },
          "{}",
        )
      ).status,
    ).toBe(200);
    expect(
      (
        await call(
          "POST /agent/sessions/:id/respond",
          "/plugins/valet-ui/agent/sessions/ses_1/respond",
          { id: "ses_1" },
          JSON.stringify({ interactionId: "int_1", response: { type: "option", optionId: "allow" } }),
        )
      ).status,
    ).toBe(200);
    expect(calls).toEqual([
      ["fork", "ses_1", { at: "msg_1", projectId: "prj_2", title: "copy", subject }],
      ["move", "ses_1", "prj_2", { subject }],
      ["compact", "ses_1", { instructions: "keep decisions", subject }],
      ["cancel", "ses_1", { subject }],
      ["respond", "ses_1", "int_1", { type: "option", optionId: "allow" }, { subject }],
    ]);
  });

  test("unavailable, operational failures and malformed responses keep their status", async () => {
    const empty = setup();
    expect((await empty.call("GET /agent/models", "/plugins/valet-ui/agent/models")).status).toBe(503);
    const calls: unknown[][] = [];
    const impl = runtime(calls);
    impl.compact = async () => {
      throw new AgentOperationError("busy", "a turn is running");
    };
    const { call } = setup(impl);
    const busy = await call(
      "POST /agent/sessions/:id/compact",
      "/plugins/valet-ui/agent/sessions/ses_1/compact",
      { id: "ses_1" },
      "{}",
    );
    expect(busy.status).toBe(409);
    const malformed = await call(
      "POST /agent/sessions/:id/respond",
      "/plugins/valet-ui/agent/sessions/ses_1/respond",
      { id: "ses_1" },
      JSON.stringify({ interactionId: "int_1", response: { type: "option" } }),
    );
    expect(malformed.status).toBe(400);
  });
});
