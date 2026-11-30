import { el } from "./dom";
import { focusDuration, focusEasing, reducedMotion } from "./motion";

const EXIT = "cubic-bezier(.64, 0, .78, 0)"; // --ease-exit in page.ts

/** A button as it sat, measured from the bottom-right inner corner of the box the row is pinned to. */
export interface Shot {
  node: HTMLElement;
  x: number;
  y: number;
  w: number;
  h: number;
  look: string;
  box: Keyframe;
}

export type Pair<T> = [from: T | undefined, to: T | undefined];

/** Pairs the buttons before a change with those after: a kept button with itself, a rebuilt one with its twin, then the rest from the right, where the row is anchored. An unpaired end is a button leaving or arriving. */
export function pairButtons<T extends { node: unknown; x: number; w: number; look: string }>(
  before: T[],
  after: T[],
): Pair<T>[] {
  const from = [...before];
  const to = [...after];
  const pairs: Pair<T>[] = [];
  const match = (same: (a: T, b: T) => boolean): void => {
    for (const b of [...to]) {
      const i = from.findIndex((a) => same(a, b));
      if (i < 0) continue;
      pairs.push([from.splice(i, 1)[0], b]);
      to.splice(to.indexOf(b), 1);
    }
  };
  match((a, b) => a.node === b.node);
  match((a, b) => a.look === b.look);
  const rightFirst = (a: T, b: T): number => b.x + b.w - (a.x + a.w);
  from.sort(rightFirst);
  to.sort(rightFirst);
  for (let i = 0; i < Math.max(from.length, to.length); i++) pairs.push([from[i], to[i]]);
  return pairs;
}

const shown = (b: HTMLElement): boolean =>
  b.isConnected && b.style.display !== "none" && !b.classList.contains("leaving");

function shoot(host: HTMLElement, nodes: HTMLElement[]): Shot[] {
  const h = host.getBoundingClientRect();
  const hs = getComputedStyle(host);
  const ax = h.right - Number.parseFloat(hs.borderRightWidth);
  const ay = h.bottom - Number.parseFloat(hs.borderBottomWidth);
  return nodes.map((node) => {
    const r = node.getBoundingClientRect();
    const s = getComputedStyle(node);
    return {
      node,
      x: r.left - ax,
      y: r.top - ay,
      w: r.width,
      h: r.height,
      look: `${node.className}|${node.textContent}`,
      box: {
        backgroundColor: s.backgroundColor,
        // The shape keeps a 1px border throughout; a button without one has it see-through.
        borderColor: Number.parseFloat(s.borderTopWidth) > 0 ? s.borderTopColor : "transparent",
        borderRadius: s.borderTopLeftRadius,
        opacity: s.opacity,
      },
    };
  });
}

const frame = (s: Shot): Keyframe => ({
  right: `${-(s.x + s.w)}px`,
  bottom: `${-(s.y + s.h)}px`,
  width: `${s.w}px`,
  height: `${s.h}px`,
  ...s.box,
});

/** The button's content without its box, centred in a morphing shape. */
function face(node: HTMLElement): HTMLElement {
  const f = node.cloneNode(true) as HTMLElement;
  f.classList.remove("fx-in", "fwd", "back", "leaving", "fx-out");
  f.style.cssText +=
    ";position:absolute;left:50%;top:50%;translate:-50% -50%;margin:0;background:none;border-color:transparent;box-shadow:none;animation:none;transition:none;white-space:nowrap";
  f.style.removeProperty("display");
  return f;
}

const blurred: Keyframe = { opacity: 0, filter: "blur(4px)", transform: "scale(.8)" };
const sharp: Keyframe = { opacity: 1, filter: "blur(0)", transform: "scale(1)" };

function blob(host: HTMLElement, from: Shot, to: Shot | undefined, ms: number): Animation[] {
  const old = face(from.node);
  const b = el("div", { class: "btn-morph", "aria-hidden": "true" }, old);
  host.append(b);
  const drop = (): void => b.remove();
  if (to === undefined) {
    const a = b.animate([frame(from), { ...frame(from), ...blurred, transform: "scale(.85)" }], {
      duration: ms * 0.4,
      easing: EXIT,
      fill: "forwards",
    });
    a.onfinish = drop;
    a.oncancel = drop;
    return [a];
  }
  const next = face(to.node);
  b.append(next);
  old.animate([sharp, blurred], { duration: ms * 0.3, easing: focusEasing(), fill: "forwards" });
  next.animate([blurred, sharp], {
    duration: ms * 0.55,
    delay: ms * 0.15,
    easing: focusEasing(),
    fill: "backwards",
  });
  const shape = b.animate([frame(from), frame(to)], { duration: ms, easing: focusEasing() });
  // The real button waits underneath, unseen, until the shape has become it.
  const hide = to.node.animate([{ opacity: 0 }, { opacity: 0 }], { duration: ms });
  hide.onfinish = drop;
  hide.oncancel = drop;
  return [shape, hide];
}

const runs = new WeakMap<HTMLElement, Animation[]>();

/** Runs `change`, then animates the buttons `pick` lists, which sit in a row pinned to the bottom-right of `host`: a button that left morphs into the one that took its place, kept ones glide to where they now sit, and the rest fade out or in. */
export function morphButtons(host: HTMLElement, pick: () => HTMLElement[], change: () => void): void {
  if (!host.isConnected || reducedMotion() || typeof host.animate !== "function") {
    change();
    return;
  }
  for (const a of runs.get(host) ?? []) a.cancel();
  const before = shoot(host, pick().filter(shown));
  change();
  // A button still fading out would hold its place in the row and let go of it with a jump; the morph replaces its exit.
  for (const n of pick()) if (n.classList.contains("leaving")) n.style.display = "none";
  const kept = new Set(before.map((s) => s.node));
  const now = pick().filter(shown);
  // An arriving button's own entrance would skew where and how it is measured; the morph is its entrance.
  for (const n of now) if (!kept.has(n)) for (const a of n.getAnimations()) a.finish();
  const after = shoot(host, now);
  const ms = focusDuration();
  const anims: Animation[] = [];
  for (const [from, to] of pairButtons(before, after)) {
    if (from !== undefined && to !== undefined && (from.node === to.node || from.look === to.look)) {
      const dx = from.x - to.x;
      const dy = from.y - to.y;
      if (Math.abs(dx) >= 0.5 || Math.abs(dy) >= 0.5)
        anims.push(
          to.node.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], {
            duration: ms,
            easing: focusEasing(),
          }),
        );
    } else if (from !== undefined) anims.push(...blob(host, from, to, ms));
    else if (to !== undefined)
      anims.push(
        to.node.animate(
          [
            { ...blurred, transform: "scale(.85)" },
            { ...sharp, opacity: to.box.opacity, transform: "none" },
          ],
          {
            duration: ms,
            delay: ms * 0.15,
            easing: focusEasing(),
            fill: "backwards",
          },
        ),
      );
  }
  runs.set(host, anims);
}
