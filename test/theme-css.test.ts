import { afterEach, describe, expect, test } from "bun:test";
import {
  applyTheme,
  CSS_MAX,
  cleanTheme,
  exportTheme,
  importTheme,
  saveCustom,
  THEME_CSS_KEY,
  THEMES,
  themeBootScript,
} from "../src/app/themes";

const colors = (THEMES[0] as (typeof THEMES)[number]).colors;
const good = { id: "my-css", name: "Styled", scheme: "dark", colors, css: ".sidebar { opacity: .9; }" };

interface FakeStyle {
  id: string;
  textContent: string;
}

function fakePage(search = "", stored: Record<string, string> = {}) {
  const store = new Map(Object.entries(stored));
  const styles: FakeStyle[] = [];
  const g = globalThis as Record<string, unknown>;
  g.localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, v),
  };
  g.location = { search };
  g.document = {
    documentElement: { dataset: {} as Record<string, string> },
    head: { append: (s: FakeStyle) => styles.push(s), appendChild: (s: FakeStyle) => styles.push(s) },
    createElement: () => ({ id: "", textContent: "" }),
    getElementById: (id: string) => styles.find((s) => s.id === id) ?? null,
  };
  return {
    store,
    styles,
    html: (g.document as { documentElement: { dataset: Record<string, string> } }).documentElement,
  };
}

afterEach(() => {
  const g = globalThis as Record<string, unknown>;
  delete g.localStorage;
  delete g.location;
  delete g.document;
});

describe("theme css", () => {
  test("a custom theme keeps its stylesheet, and a blank one is dropped", () => {
    expect(cleanTheme(good)?.css).toBe(".sidebar { opacity: .9; }");
    expect(cleanTheme({ ...good, css: "  \n" })?.css).toBeUndefined();
  });

  test("a stylesheet that is not a string or is too long is refused", () => {
    expect(cleanTheme({ ...good, css: 42 })).toBeNull();
    expect(cleanTheme({ ...good, css: "a".repeat(CSS_MAX + 1) })).toBeNull();
  });

  test("export and import carry the stylesheet", () => {
    const t = cleanTheme(good) as (typeof THEMES)[number];
    expect(JSON.parse(exportTheme(t)).css).toBe(good.css);
    expect(importTheme(exportTheme(t))?.css).toBe(good.css);
  });

  test("built-in stylesheets stay under the limit and have balanced braces", () => {
    const styled = THEMES.filter((t) => t.css !== undefined);
    expect(styled.map((t) => t.id)).toEqual([
      "aurora",
      "glasshouse",
      "synthwave",
      "phosphor",
      "letterpress",
      "receipt",
      "blueprint",
      "corkboard",
      "golden-hour",
      "inspect-element",
      "lava-lamp",
      "newspaper",
      "neon-anime-rice",
      "under-construction",
      "contrast",
    ]);
    for (const t of styled) {
      const css = t.css as string;
      expect(css.length).toBeLessThan(CSS_MAX);
      expect(css.split("{").length).toBe(css.split("}").length);
      expect(css).not.toContain("${");
    }
  });

  test("applying a theme swaps in its stylesheet and stores it for the next load", () => {
    const page = fakePage();
    saveCustom([cleanTheme(good) as (typeof THEMES)[number]]);
    applyTheme("my-css");
    expect(page.html.dataset.theme).toBe("my-css");
    expect(page.styles.find((s) => s.id === "theme-css")?.textContent).toBe(good.css);
    expect(page.store.get(THEME_CSS_KEY)).toBe(good.css);
    applyTheme("mono");
    expect(page.styles.find((s) => s.id === "theme-css")?.textContent).toBe("");
    expect(page.store.get(THEME_CSS_KEY)).toBe("");
  });

  test("saving the active custom theme repaints its stylesheet", () => {
    const page = fakePage();
    const t = cleanTheme(good) as (typeof THEMES)[number];
    saveCustom([t]);
    applyTheme("my-css");
    t.css = "body { margin: 1px; }";
    saveCustom([t]);
    expect(page.styles.find((s) => s.id === "theme-css")?.textContent).toBe("body { margin: 1px; }");
  });

  test("?safe keeps the stylesheet off the page but remembers it", () => {
    const page = fakePage("?safe");
    saveCustom([cleanTheme(good) as (typeof THEMES)[number]]);
    applyTheme("my-css");
    expect(page.styles.find((s) => s.id === "theme-css")?.textContent).toBe("");
    expect(page.store.get(THEME_CSS_KEY)).toBe(good.css);
  });

  test("the head script injects the stored stylesheet unless the page is in safe mode", () => {
    const stored = { [THEME_CSS_KEY]: "body { color: red; }", "valet-ui.theme": "aurora" };
    const normal = fakePage("", stored);
    new Function(themeBootScript)();
    expect(normal.styles.map((s) => [s.id, s.textContent])).toEqual([["theme-css", "body { color: red; }"]]);
    expect(normal.html.dataset.theme).toBe("aurora");
    for (const search of ["?safe", "?x=1&safe=1"]) {
      const safe = fakePage(search, stored);
      new Function(themeBootScript)();
      expect(safe.styles).toEqual([]);
      expect(safe.html.dataset.theme).toBe("aurora");
    }
    const notSafe = fakePage("?safety", stored);
    new Function(themeBootScript)();
    expect(notSafe.styles).toHaveLength(1);
  });
});
