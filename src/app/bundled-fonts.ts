// Fonts shipped with the plugin (latin subsets, OFL), served from /fonts/<id>.woff2.
// Every one gets an @font-face rule; the browser only downloads a file once
// something on the page uses that family.

export interface BundledFont {
  id: string;
  family: string;
  weight: string;
  style?: "italic";
}

export const BUNDLED_FONTS: BundledFont[] = [
  { id: "public-sans", family: "Public Sans", weight: "100 900" },
  { id: "comic-neue", family: "Comic Neue", weight: "400" },
  { id: "comic-neue-bold", family: "Comic Neue", weight: "700" },
  { id: "vt323", family: "VT323", weight: "400" },
  { id: "newsreader", family: "Newsreader", weight: "200 800" },
  { id: "newsreader-italic", family: "Newsreader", weight: "200 800", style: "italic" },
  { id: "bodoni-moda", family: "Bodoni Moda", weight: "400 900" },
  { id: "grenze-gotisch", family: "Grenze Gotisch", weight: "100 900" },
  { id: "architects-daughter", family: "Architects Daughter", weight: "400" },
  { id: "caveat", family: "Caveat", weight: "400 700" },
];

export const fontFaceCss = (): string =>
  BUNDLED_FONTS.map(
    (f) =>
      `@font-face { font-family: "${f.family}"; src: url("/fonts/${f.id}.woff2") format("woff2"); font-weight: ${f.weight}; font-style: ${f.style ?? "normal"}; font-display: swap; }`,
  ).join("\n");
