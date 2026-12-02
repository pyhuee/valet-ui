import type { SessionView } from "./state";
import type { InteractionOption, InteractionRequest, InteractionResponse } from "./types";

export type InteractionOutcome =
  | { state: "waiting" }
  | { state: "answered"; label: string; denied: boolean; response: InteractionResponse }
  | { state: "expired" };

export type DockAction =
  | { label: string; style: "primary" | "outline" | "ghost"; type: "option"; option: InteractionOption }
  | { label: string; style: "primary"; type: "deny-and-send"; option: InteractionOption }
  | { label: string; style: "primary"; type: "submit" };

const field = (v: unknown, key: string): unknown =>
  typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>)[key] : undefined;

const clip = (s: string, n = 60): string => {
  const line = s.replace(/\s+/g, " ").trim();
  return line.length > n ? `${line.slice(0, n - 1)}…` : line;
};

/** How an answer reads in the timeline: the chosen option's label, the quoted text, or "submitted". */
export function answerLabel(
  request: InteractionRequest,
  response: InteractionResponse,
): { label: string; denied: boolean } {
  if (response.type === "option") {
    const option = request.options?.find((o) => o.id === response.optionId);
    return { label: (option?.label ?? response.optionId).toLowerCase(), denied: option?.tone === "deny" };
  }
  if (response.type === "text") return { label: `“${clip(response.text)}”`, denied: false };
  return { label: "submitted", denied: false };
}

/** Where each request in the chat stands. One with no answer is waiting while the agent lists it or its run is still active, and expired otherwise. */
export function interactionOutcomes(view: SessionView): Map<string, InteractionOutcome> {
  const requests = new Map<string, { request: InteractionRequest; runId: string | null }>();
  const responses = new Map<string, InteractionResponse>();
  const expired = new Set<string>();
  for (const cm of view.messages) {
    for (const p of cm.parts) {
      const d = p.data;
      if (d.type === "interaction-request")
        requests.set(d.interactionId, { request: d.request, runId: cm.message.runId });
      else if (d.type === "interaction-response") responses.set(d.interactionId, d.response);
      else if (d.type === "interaction-expired") expired.add(d.interactionId);
    }
  }
  const pending = new Set(view.interactions.map((i) => i.id));
  const out = new Map<string, InteractionOutcome>();
  for (const [id, { request, runId }] of requests) {
    const response = responses.get(id);
    if (response !== undefined)
      out.set(id, { state: "answered", ...answerLabel(request, response), response });
    else if (!expired.has(id) && (pending.has(id) || (runId !== null && runId === view.activeRunId)))
      out.set(id, { state: "waiting" });
    else out.set(id, { state: "expired" });
  }
  return out;
}

export const denyOption = (request: InteractionRequest): InteractionOption | undefined =>
  request.options?.find((o) => o.tone === "deny");

/** The approval a permission leads with: a one-time allow when offered, else the first allow. */
export function primaryOption(request: InteractionRequest): InteractionOption | undefined {
  const allows = request.options?.filter((o) => o.tone === "allow") ?? [];
  return allows.find((o) => o.persistence === undefined || o.persistence === "once") ?? allows[0];
}

/** Questions and schema-less input are answered from the composer's text box. */
export const answersWithText = (request: InteractionRequest): boolean =>
  request.kind === "question" || (request.kind === "input" && request.inputSchema === undefined);

/** The dock's buttons, left to right: refusals first, the leading approval last. Typing over a permission turns its refusal into "Deny and send". */
export function dockActions(request: InteractionRequest, typed: boolean): DockAction[] {
  const options = request.options ?? [];
  const deny = denyOption(request);
  const choice = (o: InteractionOption, style: "primary" | "outline" | "ghost"): DockAction => ({
    label: o.label,
    style,
    type: "option",
    option: o,
  });
  if (request.kind === "permission" && typed && deny !== undefined) {
    return [
      ...options.filter((o) => o.tone !== "deny").map((o) => choice(o, "outline")),
      { label: "Deny and send", style: "primary", type: "deny-and-send", option: deny },
    ];
  }
  const primary = request.kind === "permission" ? primaryOption(request) : undefined;
  const ordered = [
    ...options.filter((o) => o.tone === "deny"),
    ...options.filter((o) => o.tone !== "deny" && o !== primary),
    ...(primary === undefined ? [] : [primary]),
  ];
  const actions = ordered.map((o) =>
    choice(o, o === primary ? "primary" : o.tone === "deny" ? "ghost" : "outline"),
  );
  if (request.kind === "input" && request.inputSchema !== undefined)
    actions.push({ label: "Submit", style: "primary", type: "submit" });
  return actions;
}

/** A shell command in a request's detail, where providers put one: `command`, or the same under `input` or `rawInput`. */
export function commandOf(detail: unknown): { command: string; cwd?: string } | undefined {
  for (const source of [detail, field(detail, "input"), field(detail, "rawInput")]) {
    const raw = field(source, "command");
    const command =
      typeof raw === "string"
        ? raw
        : Array.isArray(raw) && raw.every((x) => typeof x === "string")
          ? raw.join(" ")
          : undefined;
    if (command === undefined || command.trim() === "") continue;
    const cwd = field(source, "cwd");
    return typeof cwd === "string" && cwd !== "" ? { command, cwd } : { command };
  }
  return undefined;
}

/** The summary when it says more than the title. */
export const extraSummary = (request: InteractionRequest): string | undefined =>
  request.summary !== undefined &&
  request.summary.trim() !== "" &&
  request.summary.trim() !== request.title.trim()
    ? request.summary
    : undefined;
