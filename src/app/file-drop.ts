import { el } from "./dom";
import { icon } from "./icons";

export const dragHasFiles = (types: ArrayLike<string> | undefined): boolean =>
  Array.from(types ?? []).includes("Files");

/** Turns `target` into a drop zone: a faded dashed overlay shows while files are dragged over it. */
export function createFileDrop(target: HTMLElement, onFiles: (files: File[]) => void): HTMLElement {
  const overlay = el(
    "div",
    { class: "drop-overlay", "aria-hidden": "true" },
    el("div", { class: "drop-hint" }, icon("plus"), el("span", { text: "Drop here to add files" })),
  );
  let depth = 0;
  const show = (on: boolean): void => {
    if (!on) depth = 0;
    overlay.classList.toggle("on", on);
  };
  target.addEventListener("dragenter", (ev) => {
    if (!dragHasFiles(ev.dataTransfer?.types)) return;
    ev.preventDefault();
    depth++;
    show(true);
  });
  target.addEventListener("dragover", (ev) => {
    if (!dragHasFiles(ev.dataTransfer?.types)) return;
    ev.preventDefault();
    if (ev.dataTransfer) ev.dataTransfer.dropEffect = "copy";
  });
  target.addEventListener("dragleave", (ev) => {
    if (!dragHasFiles(ev.dataTransfer?.types)) return;
    depth = Math.max(0, depth - 1);
    if (depth === 0) show(false);
  });
  target.addEventListener("drop", (ev) => {
    if (!dragHasFiles(ev.dataTransfer?.types)) return;
    ev.preventDefault();
    show(false);
    const files = Array.from(ev.dataTransfer?.files ?? []);
    if (files.length > 0) onFiles(files);
  });
  return overlay;
}
