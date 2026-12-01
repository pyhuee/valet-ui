// Colour + font themes. page.ts renders every preset into CSS custom
// properties keyed by `html[data-theme]`; the first preset is the default.
// Users can also make their own (kept in localStorage, see `saveCustom`).
// A theme may carry its own stylesheet, injected only while it is active.

import { isEffect, syncEffect } from "./theme-effects";
import { absolutely } from "./theme-css/absolutely";
import { aurora } from "./theme-css/aurora";
import { blueprint } from "./theme-css/blueprint";
import { contrast } from "./theme-css/contrast";
import { corkboard } from "./theme-css/corkboard";
import { fluid } from "./theme-css/fluid";
import { frutigerAero } from "./theme-css/frutiger-aero";
import { glasshouse } from "./theme-css/glasshouse";
import { goldenHour } from "./theme-css/golden-hour";
import { inspectElement } from "./theme-css/inspect-element";
import { lavaLamp } from "./theme-css/lava-lamp";
import { letterpress } from "./theme-css/letterpress";
import { neonAnimeRice } from "./theme-css/neon-anime-rice";
import { newspaper } from "./theme-css/newspaper";
import { phosphor } from "./theme-css/phosphor";
import { receipt } from "./theme-css/receipt";
import { synthwave } from "./theme-css/synthwave";
import { underConstruction } from "./theme-css/under-construction";

export interface ThemeColors {
  bg: string;
  panel: string;
  surface: string;
  raised: string;
  border: string;
  strong: string;
  text: string;
  muted: string;
  faint: string;
  accent: string;
  "on-accent": string;
  user: string;
  code: string;
  danger: string;
  warn: string;
  ok: string;
  shadow: string;
}

export interface ThemeFonts {
  sans: string;
  mono: string;
  /** Titles and headings; falls back to `sans`. */
  heading?: string;
}

export interface Theme {
  id: string;
  name: string;
  scheme: "dark" | "light";
  colors: ThemeColors;
  fonts?: ThemeFonts;
  /** Extra stylesheet, applied on top of the app's own while this theme is active. */
  css?: string;
  /** A background effect from theme-effects.ts, run while this theme is active. */
  effect?: string;
  custom?: boolean;
}

export interface FontChoice {
  name: string;
  stack: string;
  /** Ships with valet (bundled-fonts.ts) rather than relying on the device. */
  bundled?: true;
}

export const SANS_FONTS: FontChoice[] = [
  {
    name: "Public Sans",
    stack: '"Public Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto',
    bundled: true,
  },
  { name: "Newsreader", stack: "Newsreader, serif", bundled: true },
  { name: "Bodoni Moda", stack: '"Bodoni Moda", serif', bundled: true },
  { name: "Grenze Gotisch", stack: '"Grenze Gotisch", serif', bundled: true },
  { name: "Comic Neue", stack: '"Comic Neue", cursive', bundled: true },
  { name: "Caveat", stack: "Caveat, cursive", bundled: true },
  { name: "Architects Daughter", stack: '"Architects Daughter", cursive', bundled: true },
  { name: "VT323", stack: "VT323, monospace", bundled: true },
  { name: "System", stack: 'system-ui, -apple-system, "Segoe UI", Roboto' },
  { name: "Humanist", stack: 'Seravek, "Gill Sans Nova", "Gill Sans", Calibri, Candara, "Trebuchet MS"' },
  { name: "Geometric", stack: '"Avenir Next", Avenir, Montserrat, "Century Gothic", Futura' },
  { name: "Rounded", stack: 'ui-rounded, "SF Pro Rounded", Nunito, "Hiragino Maru Gothic ProN", Quicksand' },
  { name: "Serif", stack: 'Charter, "Bitstream Charter", "Iowan Old Style", "Palatino Linotype", Georgia' },
  { name: "Mono", stack: 'ui-monospace, "JetBrains Mono", "SF Mono", Menlo, Consolas' },
];

export const MONO_FONTS: FontChoice[] = [
  { name: "System mono", stack: 'ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas' },
  { name: "JetBrains Mono", stack: '"JetBrains Mono", ui-monospace, Menlo, Consolas' },
  { name: "Fira Code", stack: '"Fira Code", "Fira Mono", ui-monospace, Menlo, Consolas' },
  { name: "Cascadia Code", stack: '"Cascadia Code", "Cascadia Mono", ui-monospace, Consolas' },
  { name: "IBM Plex Mono", stack: '"IBM Plex Mono", ui-monospace, Menlo, Consolas' },
  { name: "Courier", stack: '"Courier New", Courier' },
  { name: "VT323", stack: "VT323, monospace", bundled: true },
];

const SANS = (SANS_FONTS[0] as FontChoice).stack;
const stackOf = (name: string): string => (SANS_FONTS.find((f) => f.name === name) as FontChoice).stack;
const MONO = (MONO_FONTS[0] as FontChoice).stack;
export const DEFAULT_FONTS: ThemeFonts = { sans: SANS, mono: MONO };

const hex = (n: number): string =>
  Math.round(Math.min(255, Math.max(0, n)))
    .toString(16)
    .padStart(2, "0");

function rgb(c: string): [number, number, number] {
  const h = c.length === 4 ? c.replace(/[0-9a-f]/gi, "$&$&").slice(1) : c.slice(1, 7);
  return [0, 2, 4].map((i) => Number.parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

/** Blends `a` towards `b` by `t` (0..1). Both are `#rgb` / `#rrggbb`. */
export function mix(a: string, b: string, t: number): string {
  const [x, y] = [rgb(a), rgb(b)];
  return `#${[0, 1, 2].map((i) => hex((x[i] as number) * (1 - t) + (y[i] as number) * t)).join("")}`;
}

const luminance = (c: string): number => {
  const [r, g, b] = rgb(c).map((v) => v / 255) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** The remaining variables of a theme, worked out from its three main colours. */
export function deriveColors(
  base: { bg: string; text: string; accent: string },
  scheme: "dark" | "light",
): ThemeColors {
  const { bg, text, accent } = base;
  const dark = scheme === "dark";
  const toward = (t: number): string => mix(bg, text, t);
  return {
    bg,
    panel: toward(dark ? 0.04 : 0.03),
    surface: dark ? toward(0.06) : "#ffffff",
    raised: toward(dark ? 0.1 : 0.07),
    border: toward(dark ? 0.14 : 0.12),
    strong: toward(dark ? 0.26 : 0.25),
    text,
    muted: mix(text, bg, 0.35),
    faint: mix(text, bg, 0.6),
    accent,
    "on-accent": luminance(accent) > 0.45 ? "#0a0a0b" : "#ffffff",
    user: mix(bg, accent, dark ? 0.2 : 0.14),
    code: dark ? mix(bg, "#000000", 0.35) : toward(0.04),
    danger: dark ? "#f87171" : "#dc2626",
    warn: dark ? "#fbbf24" : "#b45309",
    ok: dark ? "#4ade80" : "#16a34a",
    shadow: dark ? "rgba(0, 0, 0, 0.5)" : "rgba(15, 15, 20, 0.08)",
  };
}

const derived = (
  id: string,
  name: string,
  scheme: "dark" | "light",
  base: { bg: string; text: string; accent: string },
  over: Partial<ThemeColors> = {},
  fonts?: ThemeFonts,
  css?: string,
  effect?: string,
): Theme => ({
  id,
  name,
  scheme,
  colors: { ...deriveColors(base, scheme), ...over },
  ...(fonts === undefined ? {} : { fonts }),
  ...(css === undefined ? {} : { css }),
  ...(effect === undefined ? {} : { effect }),
});

export const THEMES: Theme[] = [
  {
    id: "mono",
    name: "Mono",
    scheme: "dark",
    colors: {
      bg: "#0a0a0b",
      panel: "#121214",
      surface: "#161617",
      raised: "#1f1f21",
      border: "#262628",
      strong: "#3a3a3d",
      text: "#ededee",
      muted: "#a0a0a6",
      faint: "#68686e",
      accent: "#f4f4f5",
      "on-accent": "#0a0a0b",
      user: "#222224",
      code: "#0f0f10",
      danger: "#f87171",
      warn: "#fbbf24",
      ok: "#4ade80",
      shadow: "rgba(0, 0, 0, 0.55)",
    },
  },
  {
    id: "paper",
    name: "Paper",
    scheme: "light",
    colors: {
      bg: "#ffffff",
      panel: "#f6f6f7",
      surface: "#ffffff",
      raised: "#efeff1",
      border: "#e4e4e7",
      strong: "#cfcfd4",
      text: "#0a0a0b",
      muted: "#5b5b63",
      faint: "#9a9aa2",
      accent: "#0a0a0b",
      "on-accent": "#fafafa",
      user: "#f0f0f2",
      code: "#f6f6f7",
      danger: "#dc2626",
      warn: "#b45309",
      ok: "#16a34a",
      shadow: "rgba(15, 15, 20, 0.08)",
    },
  },
  {
    id: "ocean",
    name: "Ocean",
    scheme: "dark",
    colors: {
      bg: "#0d1117",
      panel: "#121821",
      surface: "#151b24",
      raised: "#1d2531",
      border: "#242d3a",
      strong: "#344050",
      text: "#d8dee9",
      muted: "#9aa5b4",
      faint: "#5f6b7a",
      accent: "#7aa2f7",
      "on-accent": "#0a0e14",
      user: "#1f3050",
      code: "#0a0e14",
      danger: "#f7768e",
      warn: "#e0af68",
      ok: "#9ece6a",
      shadow: "rgba(0, 0, 0, 0.5)",
    },
  },
  {
    id: "moss",
    name: "Moss",
    scheme: "dark",
    colors: {
      bg: "#0e110f",
      panel: "#131815",
      surface: "#151a16",
      raised: "#1d241f",
      border: "#252e27",
      strong: "#364238",
      text: "#dfe6df",
      muted: "#9cab9f",
      faint: "#627066",
      accent: "#8fd19e",
      "on-accent": "#0b0d0c",
      user: "#1e3324",
      code: "#0b0d0c",
      danger: "#f28b82",
      warn: "#e6c07b",
      ok: "#8fd19e",
      shadow: "rgba(0, 0, 0, 0.5)",
    },
  },
  {
    id: "ember",
    name: "Ember",
    scheme: "dark",
    colors: {
      bg: "#12100e",
      panel: "#181513",
      surface: "#1a1715",
      raised: "#24201c",
      border: "#2e2924",
      strong: "#433b33",
      text: "#ede6de",
      muted: "#ada296",
      faint: "#74695e",
      accent: "#f0a46c",
      "on-accent": "#12100e",
      user: "#3a2a1e",
      code: "#0e0c0b",
      danger: "#f28b82",
      warn: "#f0c674",
      ok: "#a8cc8c",
      shadow: "rgba(0, 0, 0, 0.5)",
    },
  },
  {
    id: "sand",
    name: "Sand",
    scheme: "light",
    colors: {
      bg: "#faf8f5",
      panel: "#f2eee8",
      surface: "#ffffff",
      raised: "#ebe5dc",
      border: "#e3dcd1",
      strong: "#cfc5b6",
      text: "#1f1b16",
      muted: "#6b6157",
      faint: "#a3988b",
      accent: "#c2410c",
      "on-accent": "#ffffff",
      user: "#efe7dc",
      code: "#f2eee8",
      danger: "#b91c1c",
      warn: "#a16207",
      ok: "#15803d",
      shadow: "rgba(60, 40, 20, 0.08)",
    },
  },
  derived(
    "pitch-black",
    "Pitch Black",
    "dark",
    { bg: "#000000", text: "#f2f2f2", accent: "#ffffff" },
    {
      panel: "#000000",
      surface: "#000000",
      raised: "#101010",
      border: "#1f1f1f",
      strong: "#3a3a3a",
      muted: "#9a9a9a",
      faint: "#5c5c5c",
      "on-accent": "#000000",
      user: "#161616",
      code: "#000000",
      shadow: "rgba(0, 0, 0, 0.9)",
    },
  ),
  derived(
    "midnight",
    "Midnight",
    "dark",
    { bg: "#000000", text: "#e8e8ea", accent: "#c4b5fd" },
    { panel: "#0a0a0c", surface: "#0d0d0f", raised: "#161618" },
  ),
  derived(
    "nord",
    "Nord",
    "dark",
    { bg: "#2e3440", text: "#eceff4", accent: "#88c0d0" },
    {
      panel: "#333a47",
      surface: "#3b4252",
      raised: "#434c5e",
      border: "#4c566a",
      danger: "#bf616a",
      warn: "#ebcb8b",
      ok: "#a3be8c",
    },
  ),
  derived(
    "dracula",
    "Dracula",
    "dark",
    { bg: "#282a36", text: "#f8f8f2", accent: "#bd93f9" },
    {
      panel: "#21222c",
      surface: "#2b2d3a",
      raised: "#343746",
      border: "#44475a",
      muted: "#b6b9cf",
      faint: "#6272a4",
      danger: "#ff5555",
      warn: "#f1fa8c",
      ok: "#50fa7b",
    },
  ),
  derived(
    "rose-pine",
    "Rosé Pine",
    "dark",
    { bg: "#191724", text: "#e0def4", accent: "#ebbcba" },
    {
      panel: "#1f1d2e",
      surface: "#1f1d2e",
      raised: "#26233a",
      border: "#2a2740",
      strong: "#403d52",
      muted: "#908caa",
      faint: "#6e6a86",
      danger: "#eb6f92",
      warn: "#f6c177",
      ok: "#9ccfd8",
    },
  ),
  derived(
    "tokyo-night",
    "Tokyo Night",
    "dark",
    { bg: "#1a1b26", text: "#c0caf5", accent: "#7aa2f7" },
    {
      panel: "#16161e",
      surface: "#1f2335",
      raised: "#292e42",
      border: "#2f334d",
      strong: "#3b4261",
      muted: "#a9b1d6",
      faint: "#565f89",
      user: "#283457",
      code: "#16161e",
      "on-accent": "#16161e",
      danger: "#f7768e",
      warn: "#e0af68",
      ok: "#9ece6a",
    },
  ),
  derived(
    "mocha",
    "Mocha",
    "dark",
    { bg: "#1e1e2e", text: "#cdd6f4", accent: "#cba6f7" },
    {
      panel: "#181825",
      surface: "#232334",
      raised: "#313244",
      border: "#363749",
      strong: "#45475a",
      muted: "#a6adc8",
      faint: "#6c7086",
      danger: "#f38ba8",
      warn: "#f9e2af",
      ok: "#a6e3a1",
    },
  ),
  derived(
    "gruvbox",
    "Gruvbox",
    "dark",
    { bg: "#282828", text: "#ebdbb2", accent: "#fabd2f" },
    {
      panel: "#32302f",
      surface: "#32302f",
      raised: "#3c3836",
      border: "#45403d",
      strong: "#665c54",
      muted: "#bdae93",
      faint: "#7c6f64",
      danger: "#fb4934",
      warn: "#fe8019",
      ok: "#b8bb26",
    },
  ),
  derived(
    "solarized-dark",
    "Solarized Dark",
    "dark",
    { bg: "#002b36", text: "#93a1a1", accent: "#2aa198" },
    {
      panel: "#00252f",
      surface: "#073642",
      raised: "#0b3d4a",
      border: "#124650",
      strong: "#2a5b66",
      muted: "#839496",
      faint: "#586e75",
      danger: "#dc322f",
      warn: "#b58900",
      ok: "#859900",
    },
  ),
  derived(
    "terminal",
    "Terminal",
    "dark",
    { bg: "#050805", text: "#b6f5b6", accent: "#3dff7a" },
    {
      panel: "#0a0f0a",
      surface: "#0b110b",
      raised: "#122012",
      border: "#17301a",
      strong: "#24512a",
      muted: "#7fbf7f",
      faint: "#487048",
      user: "#0f2a14",
      code: "#030503",
    },
    { sans: MONO, mono: MONO },
  ),
  derived(
    "latte",
    "Latte",
    "light",
    { bg: "#eff1f5", text: "#4c4f69", accent: "#8839ef" },
    {
      panel: "#e6e9ef",
      surface: "#fbfbfd",
      raised: "#dce0e8",
      border: "#ccd0da",
      strong: "#acb0be",
      muted: "#6c6f85",
      faint: "#9ca0b0",
      danger: "#d20f39",
      warn: "#df8e1d",
      ok: "#40a02b",
    },
  ),
  derived(
    "solarized-light",
    "Solarized Light",
    "light",
    { bg: "#fdf6e3", text: "#586e75", accent: "#268bd2" },
    {
      panel: "#f5eed9",
      surface: "#fffbed",
      raised: "#eee8d5",
      border: "#e6dfc8",
      strong: "#d3cbb0",
      muted: "#657b83",
      faint: "#93a1a1",
      danger: "#dc322f",
      warn: "#b58900",
      ok: "#859900",
    },
  ),
  derived(
    "gruvbox-light",
    "Gruvbox Light",
    "light",
    { bg: "#fbf1c7", text: "#3c3836", accent: "#af3a03" },
    {
      panel: "#f2e5bc",
      surface: "#fdf6d6",
      raised: "#ebdbb2",
      border: "#e0d0a0",
      strong: "#d5c4a1",
      muted: "#665c54",
      faint: "#928374",
      danger: "#9d0006",
      warn: "#b57614",
      ok: "#79740e",
    },
  ),
  derived(
    "parchment",
    "Parchment",
    "light",
    { bg: "#f7f1e3", text: "#2b2118", accent: "#7a3b1e" },
    {
      panel: "#efe7d4",
      surface: "#fbf7ec",
      raised: "#e8dec6",
      border: "#ddd1b6",
      strong: "#c9b994",
      muted: "#65564a",
      faint: "#9a8a76",
      "on-accent": "#fbf7ec",
    },
    { sans: stackOf("Serif"), mono: MONO },
  ),
  derived(
    "absolutely",
    "Absolutely!",
    "light",
    { bg: "#faf9f5", text: "#181818", accent: "#d97757" },
    {
      panel: "#f3f2ed",
      surface: "#ffffff",
      raised: "#eae8e1",
      border: "#dedcd4",
      strong: "#b0aea5",
      muted: "#5e5d59",
      faint: "#716e67",
      "on-accent": "#181818",
      user: "#efede7",
      code: "#f3f2ed",
      danger: "#b9442f",
      warn: "#a8741a",
      ok: "#667a4a",
      shadow: "rgba(20, 20, 19, 0.08)",
    },
    {
      sans: `"Anthropic Sans", ${SANS}`,
      mono: `"Anthropic Mono", ${MONO}`,
      heading: `"Anthropic Serif", ${stackOf("Newsreader")}`,
    },
    absolutely,
  ),
  derived(
    "blossom",
    "Blossom",
    "light",
    { bg: "#fff7f8", text: "#3a2230", accent: "#d6336c" },
    {
      panel: "#fdeef1",
      surface: "#ffffff",
      raised: "#f9e0e6",
      border: "#f2d3db",
      strong: "#e4b8c4",
      muted: "#7a5568",
      faint: "#b0909f",
      "on-accent": "#ffffff",
    },
  ),
  derived(
    "aurora",
    "Aurora",
    "dark",
    { bg: "#070912", text: "#e7e9f5", accent: "#7cf0c5" },
    {},
    undefined,
    aurora,
  ),
  derived(
    "glasshouse",
    "Glasshouse",
    "light",
    { bg: "#f6f3fc", text: "#1d1b2e", accent: "#6d4aff" },
    { muted: "#59557a", faint: "#8f8aae" },
    undefined,
    glasshouse,
  ),
  derived(
    "frutiger-aero",
    "Frutiger Aero",
    "light",
    { bg: "#79c9ef", text: "#10334f", accent: "#009fe3" },
    {
      panel: "#d7f2fa",
      surface: "#f4fdff",
      raised: "#c4ebf5",
      border: "#a8d8e7",
      strong: "#6eb8d2",
      muted: "#3f7390",
      faint: "#6fa4bb",
      user: "#a8ecfb",
      code: "#d9f2f7",
      danger: "#d63f57",
      warn: "#d97706",
      ok: "#129e5a",
      shadow: "rgba(0, 92, 140, 0.32)",
    },
    {
      sans: 'Frutiger, Segoe UI, Calibri, Candara, "Trebuchet MS"',
      mono: MONO,
      heading: "Frutiger, Segoe UI, Calibri, Candara",
    },
    frutigerAero,
  ),
  derived(
    "synthwave",
    "Synthwave",
    "dark",
    { bg: "#1a0b2e", text: "#f5e9ff", accent: "#ff4fd8" },
    { muted: "#c9a8e8", faint: "#8a6aa8", danger: "#ff5c8a", warn: "#ffd166", ok: "#5af7c8" },
    undefined,
    synthwave,
  ),
  derived(
    "phosphor",
    "Phosphor",
    "dark",
    { bg: "#120a02", text: "#ffb347", accent: "#ffcc66" },
    {
      muted: "#c98a3a",
      faint: "#7a5420",
      user: "#2a1806",
      danger: "#ff6b4a",
      warn: "#ffd27a",
      ok: "#e6c060",
    },
    { sans: "VT323, monospace", mono: "VT323, monospace" },
    phosphor,
  ),
  derived(
    "letterpress",
    "Letterpress",
    "light",
    { bg: "#f3ede1", text: "#2a2420", accent: "#a3341f" },
    { surface: "#f8f4ea", muted: "#62574c", faint: "#9a8e7e", "on-accent": "#f8f4ea" },
    {
      sans: "Newsreader, serif",
      mono: MONO,
      heading: '"Bodoni Moda", serif',
    },
    letterpress,
  ),
  derived(
    "receipt",
    "Receipt",
    "light",
    { bg: "#cfc8b8", text: "#1f1f1d", accent: "#1f1f1d" },
    { surface: "#fbfaf5", muted: "#4d4a43", faint: "#6f6b62", "on-accent": "#fbfaf5", user: "#fbfaf5" },
    { sans: "VT323, monospace", mono: "VT323, monospace" },
    receipt,
  ),
  derived(
    "blueprint",
    "Blueprint",
    "dark",
    { bg: "#123f6e", text: "#eaf2fb", accent: "#ffffff" },
    {
      panel: "#154778",
      surface: "#174c80",
      raised: "#1d5a93",
      border: "#4f7eb0",
      strong: "#9cbde0",
      muted: "#b4cde8",
      faint: "#86a9ce",
      code: "#0f3760",
      user: "#1a5288",
      "on-accent": "#123f6e",
    },
    { sans: '"Architects Daughter", cursive', mono: MONO },
    blueprint,
  ),
  derived(
    "corkboard",
    "Corkboard",
    "light",
    { bg: "#b98b5a", text: "#2b2118", accent: "#d7263d" },
    {
      panel: "#e9c98a",
      surface: "#fdfbf4",
      raised: "#f3e3bd",
      border: "#cdb184",
      strong: "#a88a5e",
      muted: "#5a4632",
      faint: "#7d6248",
      user: "#fff59d",
      code: "#f3efe2",
    },
    { sans: SANS, mono: MONO, heading: "Caveat, cursive" },
    corkboard,
  ),
  derived(
    "golden-hour",
    "Golden Hour",
    "dark",
    { bg: "#1b1530", text: "#fff4e8", accent: "#ffb86b" },
    { muted: "#ead2bf", faint: "#b9a2b4" },
    { sans: SANS, mono: MONO, heading: '"Bodoni Moda", serif' },
    goldenHour,
  ),
  derived(
    "inspect-element",
    "Inspect Element",
    "dark",
    { bg: "#202124", text: "#e8eaed", accent: "#8ab4f8" },
    {
      panel: "#292a2d",
      surface: "#2d2e31",
      raised: "#35363a",
      border: "#3c4043",
      strong: "#5f6368",
      muted: "#bdc1c6",
      faint: "#9aa0a6",
      code: "#1b1b1d",
      user: "#303134",
      danger: "#f28b82",
      warn: "#fdd663",
      ok: "#81c995",
    },
    undefined,
    inspectElement,
  ),
  derived(
    "lava-lamp",
    "Lava Lamp",
    "dark",
    { bg: "#1d0b2b", text: "#fff1ea", accent: "#ff8a5c" },
    { muted: "#f0c9bd", faint: "#b88a98" },
    undefined,
    lavaLamp,
  ),
  derived(
    "fluid",
    "Fluid",
    "dark",
    { bg: "#050508", text: "#f4f4f8", accent: "#ffffff" },
    { muted: "#c4c4d0", faint: "#9a9aa8", "on-accent": "#050508" },
    undefined,
    fluid,
    "fluid",
  ),
  derived(
    "newspaper",
    "Newspaper",
    "light",
    { bg: "#f2efe6", text: "#161616", accent: "#161616" },
    {
      surface: "#faf8f2",
      panel: "#ebe7dc",
      raised: "#e4dfd2",
      border: "#cfc9bb",
      strong: "#9a9386",
      muted: "#4a4a4a",
      faint: "#6e6e6e",
      "on-accent": "#f2efe6",
      user: "#faf8f2",
      code: "#ebe7dc",
    },
    { sans: "Newsreader, serif", mono: MONO, heading: '"Bodoni Moda", serif' },
    newspaper,
  ),
  derived(
    "neon-anime-rice",
    "Neon Anime Rice",
    "dark",
    { bg: "#2a0047", text: "#ff8ae2", accent: "#00fff0" },
    {
      muted: "#d65bff",
      faint: "#9b3dd6",
      user: "#ff00c8",
      danger: "#ff003c",
      warn: "#fff200",
      ok: "#00ff9d",
    },
    undefined,
    neonAnimeRice,
  ),
  derived(
    "under-construction",
    "Under Construction",
    "dark",
    { bg: "#000033", text: "#ffff00", accent: "#ff00ff" },
    {
      panel: "#008080",
      muted: "#00ffff",
      faint: "#c0c0c0",
      danger: "#ff0000",
      warn: "#ff8000",
      ok: "#00ff00",
    },
    {
      sans: '"Comic Neue", cursive',
      mono: "VT323, monospace",
      heading: '"Comic Neue", cursive',
    },
    underConstruction,
  ),
  derived(
    "contrast",
    "1.2:1",
    "dark",
    { bg: "#8e8e8e", text: "#9c9c9c", accent: "#a3a3a3" },
    {
      panel: "#909090",
      surface: "#939393",
      raised: "#969696",
      border: "#999999",
      strong: "#9a9a9a",
      muted: "#989898",
      faint: "#959595",
      "on-accent": "#999999",
      user: "#959595",
      code: "#8c8c8c",
      danger: "#a09494",
      warn: "#a09c94",
      ok: "#94a094",
      shadow: "rgba(0, 0, 0, 0)",
    },
    undefined,
    contrast,
  ),
];

export const DEFAULT_THEME = (THEMES[0] as Theme).id;
export const THEME_KEY = "valet-ui.theme";
export const CUSTOM_KEY = "valet-ui.custom-themes";
export const CUSTOM_CSS_KEY = "valet-ui.custom-css";
export const THEME_CSS_KEY = "valet-ui.theme-css";
const STYLE_ID = "custom-themes";
const THEME_STYLE_ID = "theme-css";
export const CSS_MAX = 64_000;

export const COLOR_RE = /^(?:#[0-9a-f]{3,8}|rgba?\([\d\s.,%/]{3,40}\))$/i;
const ID_RE = /^[a-z0-9][a-z0-9-]{0,39}$/;
const FONT_ITEM_RE = /^(?:"[\w .-]+"|'[\w .-]+'|[\w .-]+)$/;

/** Accepts a comma separated font stack of plain family names only, so it is
 * safe to put in a stylesheet. Returns the tidied stack or null. */
export function cleanFontStack(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const items = raw.split(",").map((i) => i.trim());
  if (items.length > 12 || !items.every((i) => i.length > 0 && FONT_ITEM_RE.test(i))) return null;
  return items.join(", ");
}

const KEYS = Object.keys((THEMES[0] as Theme).colors) as (keyof ThemeColors)[];

/** Validates an untrusted theme (storage, import). Returns null if unusable. */
export function cleanTheme(raw: unknown): Theme | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== "string" || !ID_RE.test(r.id) || THEMES.some((t) => t.id === r.id)) return null;
  if (typeof r.name !== "string" || r.name.trim() === "") return null;
  if (r.scheme !== "dark" && r.scheme !== "light") return null;
  const src = r.colors as Record<string, unknown> | null;
  if (typeof src !== "object" || src === null) return null;
  const colors = {} as ThemeColors;
  for (const k of KEYS) {
    const v = src[k];
    if (typeof v !== "string" || !COLOR_RE.test(v)) return null;
    colors[k] = v;
  }
  const theme: Theme = { id: r.id, name: r.name.trim().slice(0, 40), scheme: r.scheme, colors, custom: true };
  if (r.css !== undefined) {
    if (typeof r.css !== "string" || r.css.length > CSS_MAX) return null;
    if (r.css.trim() !== "") theme.css = r.css;
  }
  if (r.effect !== undefined) {
    if (!isEffect(r.effect)) return null;
    theme.effect = r.effect;
  }
  if (r.fonts !== undefined) {
    const f = r.fonts as Record<string, unknown> | null;
    const sans = cleanFontStack(f?.sans);
    const mono = cleanFontStack(f?.mono);
    if (sans === null || mono === null) return null;
    theme.fonts = { sans, mono };
    if (f?.heading !== undefined) {
      const heading = cleanFontStack(f.heading);
      if (heading === null) return null;
      theme.fonts.heading = heading;
    }
  }
  return theme;
}

const sansFeatures = (sans: string): string =>
  sans.startsWith('"Public Sans"') ? '"cv11", "ss03"' : "normal";

const block = (t: Theme): string => {
  const f = t.fonts ?? DEFAULT_FONTS;
  return `color-scheme: ${t.scheme}; ${Object.entries(t.colors)
    .map(([k, v]) => `--${k}: ${v};`)
    .join(
      " ",
    )} --font: ${f.sans}, sans-serif; --mono: ${f.mono}, monospace; --font-head: ${f.heading === undefined ? "var(--font)" : `${f.heading}, sans-serif`}; --font-features: ${sansFeatures(f.sans)};`;
};

/** `:root` carries the default so an unknown stored id still renders. */
export function themeCss(list: Theme[] = THEMES): string {
  return [
    `:root { ${block(THEMES[0] as Theme)} }`,
    ...list.map((t) => `html[data-theme="${t.id}"] { ${block(t)} }`),
  ].join("\n");
}

/** Inline head script: applies the stored theme, and its stylesheet unless
 * the page was opened with `?safe`, before first paint. */
export const themeBootScript = `try{var a=function(i,c){if(c){var s=document.createElement("style");s.id=i;s.textContent=c;document.head.appendChild(s)}};a(${JSON.stringify(STYLE_ID)},localStorage.getItem(${JSON.stringify(CUSTOM_CSS_KEY)}));if(!/[?&]safe(=|&|$)/.test(location.search))a(${JSON.stringify(THEME_STYLE_ID)},localStorage.getItem(${JSON.stringify(THEME_CSS_KEY)}));var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t)document.documentElement.dataset.theme=t}catch(e){}`;

/** `?safe` loads the page without any theme stylesheet or effect, as a way out of one that breaks it. */
export const safeMode = (): boolean => new URLSearchParams(location.search).has("safe");

let custom: Theme[] | null = null;

export function customThemes(): Theme[] {
  if (custom !== null) return custom;
  let parsed: unknown;
  try {
    parsed = JSON.parse(localStorage.getItem(CUSTOM_KEY) ?? "[]");
  } catch {
    parsed = [];
  }
  const seen = new Set<string>();
  custom = (Array.isArray(parsed) ? parsed : []).flatMap((raw) => {
    const t = cleanTheme(raw);
    if (t === null || seen.has(t.id)) return [];
    seen.add(t.id);
    return [t];
  });
  return custom;
}

export const allThemes = (): Theme[] => [...THEMES, ...customThemes()];

/** Persists the custom themes and (re)writes the stylesheet that renders them. */
export function saveCustom(list: Theme[]): void {
  custom = list;
  const css = themeCss(list).split("\n").slice(1).join("\n");
  let style = document.getElementById(STYLE_ID);
  if (style === null) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    document.head.append(style);
  }
  style.textContent = css;
  try {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
    localStorage.setItem(CUSTOM_CSS_KEY, css);
  } catch {
    // private mode; the themes last until reload
  }
  paintThemeCss();
}

/** Puts the active theme's stylesheet and effect on the page and remembers the stylesheet for the head script. */
function paintThemeCss(): void {
  const id = currentTheme();
  const theme = allThemes().find((t) => t.id === id);
  const css = theme?.css ?? "";
  syncEffect(safeMode() ? undefined : theme?.effect);
  let style = document.getElementById(THEME_STYLE_ID);
  if (style === null) {
    style = document.createElement("style");
    style.id = THEME_STYLE_ID;
    document.head.append(style);
  }
  const shown = safeMode() ? "" : css;
  if (style.textContent !== shown) style.textContent = shown;
  try {
    localStorage.setItem(THEME_CSS_KEY, css);
  } catch {
    // private mode; the stylesheet is applied for this page only
  }
}

/** Re-renders stored themes through the validator, so what the head script
 * injected from storage is replaced by checked output. */
export function syncCustom(): void {
  saveCustom(customThemes());
}

export function freshId(name: string): string {
  const base =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 28) || "theme";
  const taken = new Set(allThemes().map((t) => t.id));
  let id = `my-${base}`;
  for (let n = 2; taken.has(id); n++) id = `my-${base}-${n}`;
  return id;
}

/** A custom copy of `t`, ready to edit. */
export function copyTheme(t: Theme, name: string): Theme {
  const copy: Theme = { id: freshId(name), name, scheme: t.scheme, colors: { ...t.colors }, custom: true };
  if (t.fonts !== undefined) copy.fonts = { ...t.fonts };
  if (t.css !== undefined) copy.css = t.css;
  if (t.effect !== undefined) copy.effect = t.effect;
  return copy;
}

export function exportTheme(t: Theme): string {
  return JSON.stringify(
    {
      name: t.name,
      scheme: t.scheme,
      colors: t.colors,
      ...(t.fonts ? { fonts: t.fonts } : {}),
      ...(t.css ? { css: t.css } : {}),
      ...(t.effect ? { effect: t.effect } : {}),
    },
    null,
    2,
  );
}

/** Parses an exported theme; it gets a fresh id so it can never replace one. */
export function importTheme(text: string): Theme | null {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return null;
  }
  if (typeof raw !== "object" || raw === null) return null;
  const name = String((raw as { name?: unknown }).name ?? "Imported").slice(0, 40) || "Imported";
  return cleanTheme({ ...raw, id: freshId(name), name });
}

export function currentTheme(): string {
  const id = document.documentElement.dataset.theme;
  return allThemes().some((t) => t.id === id) ? (id as string) : DEFAULT_THEME;
}

export function applyTheme(id: string): void {
  document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem(THEME_KEY, id);
  } catch {
    // private mode; the choice lasts until reload
  }
  paintThemeCss();
}
