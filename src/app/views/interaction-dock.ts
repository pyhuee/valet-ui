import { el } from "../dom";
import { icon, iconButton, type IconName } from "../icons";
import { commandOf, type DockAction, dockActions, extraSummary } from "../interactions";
import { renderMarkdown } from "../markdown";
import type { Interaction } from "../types";
import { type FormField, type FormRaw, formFields, formValues, renderForm } from "./interaction-form";

export interface Dock {
  /** The request, drawn at the top of the composer. */
  head: HTMLElement;
  /** An input request's form, between the request and the composer bar. */
  form: HTMLElement;
  /** The answer buttons, in the composer bar. */
  buttons: HTMLElement;
  /** Shows the request stepped to, else the oldest, and returns it; null when nothing waits. */
  update(list: Interaction[], typed: boolean, busy: boolean): Interaction | null;
  /** The request `update` would show for `list`, without showing it. */
  peek(list: Interaction[]): Interaction | null;
  /** The form's values, or the first problem with them. */
  values(): { values: Record<string, unknown> } | { error: string };
}

const kindIcon = (ask: Interaction): IconName =>
  ask.kind === "question"
    ? "help"
    : ask.kind === "input"
      ? "form"
      : commandOf(ask.detail) === undefined
        ? "shield"
        : "terminal";

function detailNode(ask: Interaction): HTMLElement | undefined {
  const cmd = commandOf(ask.detail);
  if (cmd !== undefined)
    return el(
      "pre",
      { class: "dock-cmd" },
      `$ ${cmd.command}`,
      ...(cmd.cwd === undefined ? [] : ["\n", el("span", { class: "cwd", text: `in ${cmd.cwd}` })]),
    );
  const json = ask.kind === "permission" ? JSON.stringify(ask.detail, null, 2) : undefined;
  if (json === undefined || json === "{}") return undefined;
  return el(
    "details",
    { class: "dock-detail" },
    el("summary", { text: "Details" }),
    el("pre", { text: json }),
  );
}

/** A waiting permission request, question or input request, docked in the composer. `onStep` fires when the reader moves to another request. */
export function createDock(opts: {
  onAction(ask: Interaction, action: DockAction): void;
  onStep(): void;
}): Dock {
  const head = el("div", { class: "dock-req" });
  const form = el("div", { class: "dock-form-slot" });
  const buttons = el("div", { class: "dock-buttons" });
  const stepText = el("span");
  const prev = iconButton("chevronLeft", "Previous request");
  const next = iconButton("chevronRight", "Next request");
  const step = el("span", { class: "dock-step" }, prev, stepText, next);
  let list: Interaction[] = [];
  let shown: Interaction | null = null;
  let want: string | null = null;
  let buttonsKey = "";
  let fields: FormField[] = [];
  let read: (() => FormRaw) | null = null;

  const go = (delta: number): void => {
    const at = list.findIndex((x) => x.id === shown?.id);
    const target = list[(at + delta + list.length) % list.length];
    if (target === undefined || target.id === shown?.id) return;
    want = target.id;
    opts.onStep();
  };
  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));

  const peek = (next: Interaction[]): Interaction | null =>
    next.find((x) => x.id === want) ?? next.find((x) => x.id === shown?.id) ?? next[0] ?? null;

  function draw(ask: Interaction): void {
    const summary = extraSummary(ask);
    const detail = detailNode(ask);
    head.replaceChildren(
      el(
        "div",
        { class: "dock-head" },
        icon(kindIcon(ask)),
        el("span", { class: "dock-title", text: ask.title }),
        step,
      ),
      ...(summary === undefined ? [] : [el("div", { class: "dock-sum" }, renderMarkdown(summary))]),
      ...(detail === undefined ? [] : [detail]),
    );
    if (ask.kind === "input" && ask.inputSchema !== undefined) {
      fields = formFields(ask.inputSchema);
      const f = renderForm(fields);
      form.replaceChildren(f.node);
      read = f.read;
    } else {
      fields = [];
      read = null;
      form.replaceChildren();
    }
    buttonsKey = "";
  }

  return {
    head,
    form,
    buttons,
    update(next, typed, busy) {
      list = next;
      const ask = peek(next);
      if (ask === null) {
        shown = null;
        want = null;
        read = null;
        buttonsKey = "";
        head.replaceChildren();
        form.replaceChildren();
        buttons.replaceChildren();
        return null;
      }
      if (ask.id !== shown?.id) {
        shown = ask;
        want = ask.id;
        draw(ask);
      }
      step.style.display = next.length > 1 ? "" : "none";
      stepText.textContent = `${next.indexOf(ask) + 1} of ${next.length}`;
      const key = `${ask.id}|${typed}`;
      if (key !== buttonsKey) {
        buttonsKey = key;
        buttons.replaceChildren(
          ...dockActions(ask, typed).map((action) => {
            const b = el("button", { type: "button", class: `dock-btn ${action.style}`, text: action.label });
            b.addEventListener("click", () => opts.onAction(ask, action));
            return b;
          }),
        );
      }
      // Kept across a busy spell, so they dim in place instead of being rebuilt.
      for (const b of Array.from(buttons.children)) (b as HTMLButtonElement).disabled = busy;
      return ask;
    },
    peek,
    values: () => (read === null ? { values: {} } : formValues(fields, read())),
  };
}
