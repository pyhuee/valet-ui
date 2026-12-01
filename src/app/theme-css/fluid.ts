const glass = (tint: string, blur: string): string =>
  `background: ${tint}; -webkit-backdrop-filter: blur(${blur}) saturate(1.7); backdrop-filter: blur(${blur}) saturate(1.7); border-color: rgba(255, 255, 255, .1);`;

export const fluid = `
body {
  background:
    radial-gradient(60vw 50vh at 22% 30%, rgba(92, 52, 190, .32), transparent 70%),
    radial-gradient(50vw 50vh at 78% 72%, rgba(0, 150, 170, .26), transparent 70%),
    var(--bg);
}
.sidebar, .composer, .modal, .menu {
  ${glass("rgba(12, 12, 18, .3)", "26px")}
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .08), 0 24px 64px -28px rgba(0, 0, 0, .6);
}
.chat-header {
  background: none;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  -webkit-mask: linear-gradient(#000 55%, transparent);
  mask: linear-gradient(#000 55%, transparent);
}
.composer-wrap::before { display: none; }
.fluid-bg { opacity: .82; }
.msg .bubble { text-shadow: 0 1px 6px rgba(0, 0, 0, .5); }
.msg.assistant .bubble { padding: 14px 18px; border: 1px solid; border-radius: var(--r-lg); ${glass("rgba(12, 12, 18, .28)", "18px")} }
.msg.user .bubble { border: 1px solid; ${glass("rgba(28, 28, 40, .42)", "18px")} }
.msg .bubble pre, .md-table { background: rgba(0, 0, 0, .28); border-color: rgba(255, 255, 255, .08); }
.msg .meta, .chat-header .session-title, .sidebar { text-shadow: 0 1px 5px rgba(0, 0, 0, .7); }
.session-row:hover { background: rgba(255, 255, 255, .06); }
.session-row.open { background: rgba(255, 255, 255, .11); }
.modal-backdrop { background: rgba(0, 0, 0, .18); }
`;
