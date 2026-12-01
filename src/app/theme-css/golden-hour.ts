const stars = [
  [8, 12],
  [19, 30],
  [27, 8],
  [36, 22],
  [44, 5],
  [52, 34],
  [61, 14],
  [70, 27],
  [77, 6],
  [88, 20],
  [94, 38],
  [14, 44],
  [58, 47],
  [83, 49],
]
  .map(([x, y]) => `radial-gradient(1.4px 1.4px at ${x}% ${y}%, #fff, transparent)`)
  .join(", ");

export const goldenHour = `
@property --gh-top { syntax: "<color>"; inherits: false; initial-value: #0b0b24; }
@property --gh-mid { syntax: "<color>"; inherits: false; initial-value: #2a1d4a; }
@property --gh-low { syntax: "<color>"; inherits: false; initial-value: #b4465a; }
html { timeline-scope: --gh-chat; }
.messages {
  scroll-timeline: --gh-chat block;
  -webkit-mask: linear-gradient(transparent, #000 64px, #000 calc(100% - 12px), transparent);
  mask: linear-gradient(transparent, #000 64px, #000 calc(100% - 12px), transparent);
}
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: linear-gradient(var(--gh-top), var(--gh-mid) 58%, var(--gh-low));
  animation: gh-sky linear both;
  animation-timeline: --gh-chat;
}
@keyframes gh-sky {
  0% { --gh-top: #1d2848; --gh-mid: #46568a; --gh-low: #e0956a; }
  35% { --gh-top: #1c4a84; --gh-mid: #3a6fab; --gh-low: #86b3d8; }
  70% { --gh-top: #36397a; --gh-mid: #a85a78; --gh-low: #f5a862; }
  100% { --gh-top: #0b0b24; --gh-mid: #2a1d4a; --gh-low: #b4465a; }
}
.app::before {
  content: "";
  position: fixed;
  z-index: -1;
  left: 84%;
  top: 98%;
  width: 30vmin;
  height: 30vmin;
  translate: -50% -50%;
  pointer-events: none;
  border-radius: 50%;
  background: radial-gradient(circle, #fff3c4 0 17%, #ffcf70 28%, rgba(255, 140, 80, .32) 50%, transparent 70%);
  filter: hue-rotate(-24deg) saturate(1.3);
  animation: gh-sun linear both;
  animation-timeline: --gh-chat;
}
@keyframes gh-sun {
  0% { left: 12%; top: 82%; filter: none; }
  35% { left: 42%; top: 7%; filter: none; }
  70% { left: 66%; top: 48%; filter: hue-rotate(-10deg); }
  100% { left: 84%; top: 98%; filter: hue-rotate(-24deg) saturate(1.3); }
}
body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(circle at 80% 15%, #fffbe8 0 13px, rgba(255, 251, 232, .22) 14px 30px, transparent 48px), ${stars};
  background-size: 100% 100%, 380px 300px;
  opacity: .9;
  animation: gh-stars linear both;
  animation-timeline: --gh-chat;
}
@keyframes gh-stars { 0%, 72% { opacity: 0; } 100% { opacity: .9; } }
.chat-header { background: none; }
.composer-wrap::before { display: none; }
.sidebar, .composer, .modal, .menu {
  background: rgba(20, 14, 38, .36);
  -webkit-backdrop-filter: blur(22px) saturate(1.3);
  backdrop-filter: blur(22px) saturate(1.3);
  border-color: rgba(255, 236, 214, .16);
}
.msg .bubble, .chat-header .session-title, .sidebar .brand { text-shadow: 0 1px 14px rgba(20, 10, 40, .5); }
.sidebar .brand, .chat-header .session-title { font-family: var(--font-head); font-style: italic; }
.msg.user .bubble { background: rgba(255, 222, 194, .16); border: 1px solid rgba(255, 236, 214, .2); }
.msg .bubble pre, .md-table { background: rgba(10, 6, 24, .42); border-color: rgba(255, 236, 214, .12); }
.composer .send:not(:disabled) { background: linear-gradient(135deg, #ffd27a, #ff7a59); color: #2a1020; }
`;
