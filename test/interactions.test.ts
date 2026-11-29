import { describe, expect, test } from "bun:test";
import {
  answerLabel,
  answersWithText,
  commandOf,
  dockActions,
  extraSummary,
  interactionOutcomes,
} from "../src/app/interactions";
import { newSessionView } from "../src/app/state";
import type { ChatMessage, Interaction, InteractionRequest, Part, PartData, Session } from "../src/app/types";

const session: Session = {
  id: "ses_1",
  projectId: "prj_1",
  title: null,
  color: null,
  parentSessionId: null,
  status: "running",
  settings: {},
  providerState: {},
  createdAt: 1,
  updatedAt: 1,
  lastMessageAt: null,
  lastResponseAt: null,
};

const allowOnce = { id: "allow", label: "Allow once", tone: "allow", persistence: "once" } as const;
const always = {
  id: "always",
  label: "Allow for this session",
  tone: "allow",
  persistence: "session",
} as const;
const deny = { id: "deny", label: "Deny", tone: "deny", persistence: "once" } as const;

const permission: InteractionRequest = {
  kind: "permission",
  title: "Run bun test",
  summary: "Run bun test",
  detail: { command: "bun test", cwd: "/repo" },
  options: [allowOnce, always, deny],
};

const part = (id: string, data: PartData): Part => ({
  id,
  messageId: "msg_1",
  idx: 0,
  status: "complete",
  type: data.type,
  data,
  createdAt: 1,
  updatedAt: 1,
});

const message = (runId: string, parts: Part[]): ChatMessage => ({
  message: {
    id: `msg_${runId}`,
    sessionId: "ses_1",
    seq: 1,
    role: "assistant",
    authorPrincipalId: null,
    runId,
    status: "complete",
    origin: null,
    meta: {},
    createdAt: 1,
    updatedAt: 1,
  },
  parts,
});

const pending = (id: string, runId = "run_1"): Interaction => ({
  ...permission,
  id,
  sessionId: "ses_1",
  runId,
  status: "pending",
  createdAt: 1,
});

const request = (id: string): Part =>
  part(`prt_${id}`, { type: "interaction-request", interactionId: id, request: permission });

describe("interactionOutcomes", () => {
  test("a request the agent still lists is waiting; one from a finished run with no answer expired", () => {
    const view = newSessionView(session, [
      message("run_0", [request("ix_old")]),
      message("run_1", [request("ix_new")]),
    ]);
    view.interactions = [pending("ix_new")];
    const out = interactionOutcomes(view);
    expect(out.get("ix_new")).toEqual({ state: "waiting" });
    expect(out.get("ix_old")).toEqual({ state: "expired" });
  });

  test("a request in the active run waits before the agent's state has caught up", () => {
    const view = newSessionView(session, [message("run_1", [request("ix_1")])]);
    view.activeRunId = "run_1";
    expect(interactionOutcomes(view).get("ix_1")).toEqual({ state: "waiting" });
  });

  test("an answer anywhere in the chat resolves the request, and a refusal is marked denied", () => {
    const view = newSessionView(session, [
      message("run_1", [
        request("ix_1"),
        part("prt_r", {
          type: "interaction-response",
          interactionId: "ix_1",
          response: { type: "option", optionId: "deny" },
        }),
      ]),
    ]);
    view.interactions = [pending("ix_1")];
    expect(interactionOutcomes(view).get("ix_1")).toEqual({
      state: "answered",
      label: "deny",
      denied: true,
      response: { type: "option", optionId: "deny" },
    });
  });
});

describe("answerLabel", () => {
  test("options read as their label, text is quoted and clipped, values read as submitted", () => {
    expect(answerLabel(permission, { type: "option", optionId: "always" })).toEqual({
      label: "allow for this session",
      denied: false,
    });
    expect(answerLabel(permission, { type: "option", optionId: "gone" }).label).toBe("gone");
    expect(answerLabel(permission, { type: "text", text: "the  arm64\nrunner" }).label).toBe(
      "“the arm64 runner”",
    );
    expect(answerLabel(permission, { type: "text", text: "x".repeat(80) }).label).toHaveLength(62);
    expect(answerLabel(permission, { type: "values", values: { a: 1 } }).label).toBe("submitted");
  });
});

describe("dockActions", () => {
  const shape = (r: InteractionRequest, typed = false) =>
    dockActions(r, typed).map((a) => `${a.style}:${a.label}`);

  test("a permission lists refusals first and leads with the one-time allow, last", () => {
    expect(shape(permission)).toEqual(["ghost:Deny", "outline:Allow for this session", "primary:Allow once"]);
  });

  test("typing over a permission turns its refusal into Deny and send", () => {
    const actions = dockActions(permission, true);
    expect(actions.map((a) => `${a.style}:${a.label}`)).toEqual([
      "outline:Allow once",
      "outline:Allow for this session",
      "primary:Deny and send",
    ]);
    expect(actions.at(-1)).toMatchObject({ type: "deny-and-send", option: deny });
  });

  test("without a one-time allow the first allow leads; without a refusal typing changes nothing", () => {
    const devin: InteractionRequest = { kind: "permission", title: "Edit", options: [always] };
    expect(shape(devin)).toEqual(["primary:Allow for this session"]);
    expect(shape(devin, true)).toEqual(["primary:Allow for this session"]);
  });

  test("a question offers its choices; a form adds Submit after its refusal", () => {
    const question: InteractionRequest = {
      kind: "question",
      title: "Which runner?",
      options: [
        { id: "a", label: "arm64", tone: "neutral" },
        { id: "b", label: "x64", tone: "neutral" },
      ],
    };
    expect(shape(question)).toEqual(["outline:arm64", "outline:x64"]);
    const form: InteractionRequest = {
      kind: "input",
      title: "Release",
      inputSchema: { type: "object", properties: {} },
      options: [{ id: "deny", label: "Decline", tone: "deny" }],
    };
    expect(shape(form)).toEqual(["ghost:Decline", "primary:Submit"]);
  });
});

describe("answersWithText", () => {
  test("questions and schema-less input are typed; permissions and forms are not", () => {
    expect(answersWithText({ kind: "question", title: "q" })).toBe(true);
    expect(answersWithText({ kind: "input", title: "i" })).toBe(true);
    expect(answersWithText({ kind: "input", title: "i", inputSchema: { type: "object" } })).toBe(false);
    expect(answersWithText(permission)).toBe(false);
  });
});

describe("commandOf", () => {
  test("finds the command where each provider puts it", () => {
    expect(commandOf({ command: "bun test", cwd: "/repo" })).toEqual({ command: "bun test", cwd: "/repo" });
    expect(commandOf({ toolName: "Bash", input: { command: "ls -la" } })).toEqual({ command: "ls -la" });
    expect(commandOf({ title: "x", rawInput: { command: ["git", "status"] } })).toEqual({
      command: "git status",
    });
  });

  test("anything else has no command", () => {
    expect(commandOf(undefined)).toBeUndefined();
    expect(commandOf({ changes: [] })).toBeUndefined();
    expect(commandOf({ command: "  " })).toBeUndefined();
    expect(commandOf("bun test")).toBeUndefined();
  });
});

describe("extraSummary", () => {
  test("drops a summary that only repeats the title", () => {
    expect(extraSummary(permission)).toBeUndefined();
    expect(extraSummary({ ...permission, summary: "Needs a port" })).toBe("Needs a port");
    expect(extraSummary({ ...permission, summary: "  " })).toBeUndefined();
  });
});
