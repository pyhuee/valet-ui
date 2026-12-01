import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import { MAX_RAW_FILE_BYTES, PDF_ASSET_ROOT } from "../../file-types";
import { readFileBytes } from "../api";
import { el } from "../dom";
import { iconButton } from "../icons";

type PdfJs = typeof import("pdfjs-dist");

export interface PdfView {
  node: HTMLElement;
  page(): number;
  close(): void;
}

export function pdfView(src: string, initialPage: number, failed: (message: string) => void): PdfView {
  const previous = iconButton("chevronLeft", "Previous page");
  const next = iconButton("chevronRight", "Next page");
  const count = el("span", { class: "fv-count", "aria-live": "polite" });
  const pager = el(
    "div",
    { class: "fv-nav fv-pdf-nav", role: "group", "aria-label": "PDF pages" },
    previous,
    count,
    next,
  );
  pager.hidden = true;
  const pageHolder = el("div", { class: "fv-pdf-page" });
  const node = el(
    "div",
    { class: "fv-pdf" },
    el("div", { class: "fv-empty", role: "status" }, el("span", { class: "fv-loading", text: "Loading…" })),
  );

  const abort = new AbortController();
  let loading: PDFDocumentLoadingTask | undefined;
  let rendering: RenderTask | undefined;
  let pdf: PDFDocumentProxy | undefined;
  let busy = false;
  let current = initialPage;

  function release(): void {
    rendering?.cancel();
    rendering = undefined;
    void loading?.destroy().catch(() => {});
    loading = undefined;
    pdf = undefined;
  }

  function fail(message: string): void {
    release();
    failed(message);
    node.replaceChildren(
      el(
        "div",
        { class: "fv-empty", role: "status" },
        el("div", {}, el("b", { text: message }), el("span", { text: "Use Download to open the original." })),
      ),
    );
  }

  async function paint(number: number): Promise<void> {
    if (busy || pdf === undefined || number < 1 || number > pdf.numPages) return;
    const doc = pdf;
    busy = true;
    try {
      const page = await doc.getPage(number);
      if (abort.signal.aborted) return;
      const original = page.getViewport({ scale: 1 });
      const scale = Math.min(2, 2000 / Math.max(original.width, original.height));
      const viewport = page.getViewport({ scale });
      const canvas = el("canvas", { role: "img", "aria-label": `Page ${number} of ${doc.numPages}` });
      canvas.width = Math.max(1, Math.ceil(viewport.width));
      canvas.height = Math.max(1, Math.ceil(viewport.height));
      rendering = page.render({ canvas, viewport });
      await rendering.promise;
      rendering = undefined;
      if (abort.signal.aborted) return;
      page.cleanup();
      current = number;
      previous.disabled = number === 1;
      next.disabled = number === doc.numPages;
      count.textContent = `${number} / ${doc.numPages}`;
      pageHolder.replaceChildren(canvas);
      if (pageHolder.parentElement !== node) {
        pager.hidden = doc.numPages === 1;
        node.replaceChildren(pager, pageHolder);
      }
      node.parentElement?.scrollTo(0, 0);
    } catch {
      if (!abort.signal.aborted) fail("Can't render this PDF page");
    } finally {
      busy = false;
    }
  }

  previous.addEventListener("click", () => void paint(current - 1));
  next.addEventListener("click", () => void paint(current + 1));

  async function load(): Promise<void> {
    try {
      const blob = await readFileBytes(src, AbortSignal.any([abort.signal, AbortSignal.timeout(30_000)]));
      if (blob.size > MAX_RAW_FILE_BYTES) {
        fail("This file is too large to preview");
        return;
      }
      const root = new URL(PDF_ASSET_ROOT, location.href).href;
      const { getDocument, GlobalWorkerOptions } = (await import(`${root}build/pdf.min.mjs`)) as PdfJs;
      const data = await blob.arrayBuffer();
      if (abort.signal.aborted) return;
      GlobalWorkerOptions.workerSrc = `${root}build/pdf.worker.min.mjs`;
      loading = getDocument({
        data,
        cMapUrl: `${root}cmaps/`,
        standardFontDataUrl: `${root}standard_fonts/`,
        iccUrl: `${root}iccs/`,
        wasmUrl: `${root}wasm/`,
      });
      pdf = await loading.promise;
      if (!abort.signal.aborted) await paint(Math.min(current, pdf.numPages));
    } catch (error) {
      if (abort.signal.aborted) return;
      const password = error instanceof Error && error.name === "PasswordException";
      fail(password ? "This PDF requires a password" : "Can't preview this PDF");
    }
  }

  void load();
  return {
    node,
    page: () => current,
    close() {
      abort.abort();
      release();
      pageHolder.replaceChildren();
      node.replaceChildren();
    },
  };
}
