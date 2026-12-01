import { logoUrl } from "../logos";

const spark = logoUrl("claude");

export const ANTHROPIC_FONT_SOURCE =
  "https://raw.githubusercontent.com/matthieuhuguet/anthropic-fonts/4fdbcccccc3643e79ed16a54c4a25a8ef2d3db50/woff2-original/";

const fontFaces = [
  ["Anthropic Sans", "AnthropicSans-Romans", "normal"],
  ["Anthropic Sans", "AnthropicSans-Italics", "italic"],
  ["Anthropic Serif", "AnthropicSerif-Romans", "normal"],
  ["Anthropic Serif", "AnthropicSerif-Italics", "italic"],
  ["Anthropic Mono", "AnthropicMono", "normal"],
]
  .map(
    ([family, file, style]) => `@font-face {
  font-family: "${family}";
  src: url("${ANTHROPIC_FONT_SOURCE}${file}.woff2") format("woff2");
  font-style: ${style};
  font-weight: 300 800;
  font-display: swap;
}`,
  )
  .join("\n");

export const absolutely = `
${fontFaces}
.landing {
  flex-direction: column;
  gap: 12px;
  font: 400 clamp(1.9rem, 4vw, 2.8rem) / 1.1 var(--font-head);
  letter-spacing: -.035em;
  color: var(--text);
}
.landing::before {
  content: "";
  width: 30px;
  height: 30px;
  background: var(--accent);
  -webkit-mask: ${spark} center / contain no-repeat;
  mask: ${spark} center / contain no-repeat;
}
.main[data-landing] .messages { padding-block-end: 24px; }
.sidebar .brand { font-size: 20px; }
.session-row { border-radius: 8px; }
.chat-header .session-title { font-family: var(--font); }
.messages { gap: 22px; }
.msg.assistant .bubble > div:not([class]) {
  font: 400 17px / 1.55 var(--font-head);
}
.msg.user .bubble {
  border-radius: 16px;
  padding: 10px 16px;
}
.part-row[open] .body {
  margin: 4px 0 0;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
}
.composer { border-radius: 18px; }
.composer .send, .composer .stop { border-radius: 10px; }
.composer .send:not(:disabled) {
  background: #ad4f34;
  color: #fff;
}
.composer .send:hover:not(:disabled) { background: #963f29; }
`;
