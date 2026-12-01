const tags = [
  "div",
  "span",
  "p",
  "button",
  "li",
  "ul",
  "ol",
  "a",
  "code",
  "pre",
  "strong",
  "em",
  "label",
  "table",
  "tr",
  "td",
  "th",
];
const target = ":hover:not(:has(:hover))";
const labels = tags
  .map(
    (t) =>
      `${t}${target}::after { content: "${t}"; } ${t}[class]${target}::after { content: "${t}." attr(class); }`,
  )
  .join("\n");

export const inspectElement = `
:where(.app, .modal-backdrop) :is(div) { outline: 1px solid rgba(242, 139, 130, .22); outline-offset: -1px; }
:where(.app, .modal-backdrop) :is(p, li) { outline: 1px solid rgba(253, 214, 99, .3); outline-offset: -1px; }
:where(.app, .modal-backdrop) :is(span) { outline: 1px solid rgba(129, 201, 149, .26); outline-offset: -1px; }
:where(.app, .modal-backdrop) :is(button, a) { outline: 1px solid rgba(138, 180, 248, .34); outline-offset: -1px; }
:where(.app, .modal-backdrop) :is(pre, code) { outline: 1px solid rgba(120, 217, 236, .3); outline-offset: -1px; }
${target} {
  anchor-name: --inspect;
  outline: 1px solid #8ab4f8 !important;
  background-image: linear-gradient(rgba(111, 168, 220, .55), rgba(111, 168, 220, .55)), linear-gradient(rgba(147, 196, 125, .55), rgba(147, 196, 125, .55)) !important;
  background-clip: content-box, padding-box !important;
}
${target}::after {
  position: fixed;
  position-anchor: --inspect;
  top: anchor(bottom, 100%);
  left: anchor(left, 0px);
  position-try-fallbacks: flip-block;
  z-index: 10000;
  margin-top: 4px;
  padding: 3px 7px;
  border-radius: 3px;
  background: #3c4043;
  color: #f28b82;
  font: 500 11px/1.4 var(--mono);
  white-space: nowrap;
  text-transform: none;
  letter-spacing: 0;
  pointer-events: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .5);
}
${labels}
body::after {
  content: "Hover anything to inspect it";
  position: fixed;
  right: 18px;
  bottom: 12px;
  font: 11px var(--mono);
  color: var(--faint);
  pointer-events: none;
}
@media (max-width: 1299px) { body::after { display: none; } }
`;
