const blobs: [string, string, string, number][] = [
  ["--l1", "4.5vmax", "22%", 19],
  ["--l2", "3vmax", "62%", 27],
  ["--l3", "5.5vmax", "80%", 23],
  ["--l4", "3.5vmax", "40%", 31],
  ["--l5", "2.5vmax", "10%", 37],
];

export const lavaLamp = `
${blobs.map(([p]) => `@property ${p} { syntax: "<percentage>"; inherits: false; initial-value: 110%; }`).join("\n")}
${blobs.map(([p], i) => `@keyframes lava-${i} { from { ${p}: ${110 - i * 7}%; } to { ${p}: ${-12 + i * 9}%; } }`).join("\n")}
body::before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  width: 50vw;
  height: 50vh;
  z-index: -1;
  pointer-events: none;
  transform: scale(2);
  transform-origin: 0 0;
  background:
    ${blobs.map(([p, r, x]) => `radial-gradient(circle ${r} at ${x} var(${p}), #fff 96%, transparent)`).join(",\n    ")},
    radial-gradient(24vmax 3.5vmax at 50% 103%, #fff 96%, transparent),
    radial-gradient(16vmax 2vmax at 50% -2%, #fff 96%, transparent),
    #000;
  filter: blur(14px) contrast(28);
  mix-blend-mode: screen;
  opacity: .62;
  animation: ${blobs.map(([, , , d], i) => `lava-${i} ${d}s ease-in-out ${-d * (0.2 + i * 0.17)}s infinite alternate`).join(", ")};
}
body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: linear-gradient(165deg, #c2185b, #d84315 55%, #e8901c);
  mix-blend-mode: multiply;
}
.chat-header { background: linear-gradient(color-mix(in srgb, var(--bg) 70%, transparent) 30%, transparent); }
.composer-wrap::before { display: none; }
.sidebar, .composer, .modal, .menu {
  background: rgba(29, 11, 43, .5);
  -webkit-backdrop-filter: blur(24px) saturate(1.4);
  backdrop-filter: blur(24px) saturate(1.4);
  border-color: rgba(255, 200, 170, .14);
}
.msg .bubble, .chat-header .session-title { text-shadow: 0 1px 10px rgba(29, 11, 43, .7); }
.msg.user .bubble { background: rgba(29, 11, 43, .55); border: 1px solid rgba(255, 200, 170, .16); }
.msg .bubble pre, .md-table { background: rgba(20, 6, 30, .6); }
.composer .send:not(:disabled) { background: linear-gradient(135deg, #ffb347, #ff5e62); color: #1d0b2b; }
`;
