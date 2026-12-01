const sceneSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0874d6"/>
      <stop offset="0.48" stop-color="#38b9ef"/>
      <stop offset="1" stop-color="#c9f4ff"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.18" stop-color="#ffffff" stop-opacity="0.96"/>
      <stop offset="0.42" stop-color="#bffff7" stop-opacity="0.66"/>
      <stop offset="1" stop-color="#5cc8ff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8be8ff"/>
      <stop offset="0.5" stop-color="#29a9dd"/>
      <stop offset="1" stop-color="#0a74b8"/>
    </linearGradient>
    <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9bea61"/>
      <stop offset="0.55" stop-color="#43bd3f"/>
      <stop offset="1" stop-color="#168435"/>
    </linearGradient>
    <linearGradient id="glassTower" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#d9fbff"/>
      <stop offset="0.42" stop-color="#4da8d5"/>
      <stop offset="1" stop-color="#153e78"/>
    </linearGradient>
    <radialGradient id="bubble" cx="0.34" cy="0.26" r="0.78">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="0.2" stop-color="#c8fbff" stop-opacity="0.18"/>
      <stop offset="0.68" stop-color="#4bc7ff" stop-opacity="0.08"/>
      <stop offset="0.92" stop-color="#aef7ff" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0.52"/>
    </radialGradient>
    <linearGradient id="wing" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#69f4ff"/>
      <stop offset="0.48" stop-color="#247fe4"/>
      <stop offset="1" stop-color="#4d2ea8"/>
    </linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="cloudSoft"><feGaussianBlur stdDeviation="2.4"/></filter>
    <clipPath id="orbClip"><circle cx="770" cy="326" r="268"/></clipPath>
    <path id="spark" d="M0 -18 L4.5 -4.5 L18 0 L4.5 4.5 L0 18 L-4.5 4.5 L-18 0 L-4.5 -4.5 Z"/>
  </defs>

  <rect width="1600" height="900" fill="url(#sky)"/>
  <circle cx="1348" cy="132" r="330" fill="url(#sun)"/>
  <circle cx="1348" cy="132" r="84" fill="#ffffff" opacity="0.82" filter="url(#soft)"/>
  <ellipse cx="1325" cy="132" rx="230" ry="18" fill="#c9ffff" opacity="0.28" transform="rotate(-18 1325 132)"/>
  <ellipse cx="1350" cy="145" rx="330" ry="10" fill="#ffffff" opacity="0.2" transform="rotate(-18 1350 145)"/>

  <g fill="#ffffff" filter="url(#cloudSoft)">
    <g opacity="0.92">
      <ellipse cx="198" cy="146" rx="112" ry="35"/>
      <ellipse cx="268" cy="126" rx="76" ry="42"/>
      <ellipse cx="116" cy="132" rx="60" ry="30"/>
    </g>
    <g opacity="0.78">
      <ellipse cx="1035" cy="205" rx="124" ry="34"/>
      <ellipse cx="1118" cy="187" rx="68" ry="38"/>
      <ellipse cx="948" cy="190" rx="64" ry="28"/>
    </g>
    <g opacity="0.64">
      <ellipse cx="545" cy="112" rx="112" ry="30"/>
      <ellipse cx="620" cy="98" rx="58" ry="34"/>
    </g>
    <g opacity="0.82">
      <ellipse cx="1410" cy="360" rx="142" ry="31"/>
      <ellipse cx="1490" cy="342" rx="72" ry="37"/>
    </g>
  </g>

  <g clip-path="url(#orbClip)">
    <circle cx="770" cy="326" r="268" fill="#1b91df" opacity="0.2"/>
    <path d="M520 254 C620 160 735 208 800 150 C895 64 1030 152 1038 306 C930 262 880 352 780 324 C678 294 620 350 520 254 Z" fill="#ffffff" opacity="0.2"/>
    <path d="M548 430 C650 382 718 466 812 414 C918 356 962 450 1054 414 L1054 604 L520 604 Z" fill="#65e3ff" opacity="0.18"/>
    <path d="M606 196 C690 224 748 186 820 238 C884 284 944 244 1002 300" fill="none" stroke="#ffffff" stroke-width="24" opacity="0.18" stroke-linecap="round"/>
    <path d="M580 378 C690 330 762 390 844 342 C920 298 968 330 1028 366" fill="none" stroke="#b7fbff" stroke-width="15" opacity="0.22" stroke-linecap="round"/>
  </g>
  <circle cx="770" cy="326" r="268" fill="url(#bubble)" stroke="#e8ffff" stroke-width="4" opacity="0.82"/>
  <path d="M590 160 C520 236 500 332 532 428" fill="none" stroke="#ffffff" stroke-width="13" opacity="0.48" stroke-linecap="round"/>
  <path d="M930 128 C1014 184 1060 270 1056 366" fill="none" stroke="#b7ffff" stroke-width="7" opacity="0.38" stroke-linecap="round"/>

  <g opacity="0.92">
    <rect x="94" y="472" width="42" height="100" fill="url(#glassTower)"/>
    <rect x="145" y="420" width="50" height="152" fill="url(#glassTower)"/>
    <rect x="207" y="468" width="68" height="104" fill="url(#glassTower)"/>
    <rect x="288" y="392" width="56" height="180" fill="url(#glassTower)"/>
    <rect x="354" y="450" width="88" height="122" fill="url(#glassTower)"/>
    <rect x="455" y="424" width="48" height="148" fill="url(#glassTower)"/>
    <rect x="515" y="380" width="72" height="192" fill="url(#glassTower)"/>
    <rect x="600" y="452" width="84" height="120" fill="url(#glassTower)"/>
    <rect x="700" y="404" width="44" height="168" fill="url(#glassTower)"/>
    <rect x="756" y="430" width="92" height="142" fill="url(#glassTower)"/>
    <rect x="860" y="374" width="55" height="198" fill="url(#glassTower)"/>
    <rect x="930" y="442" width="96" height="130" fill="url(#glassTower)"/>
    <rect x="1042" y="458" width="48" height="114" fill="url(#glassTower)"/>
    <g stroke="#d7fbff" stroke-width="2" opacity="0.42">
      <path d="M160 430 V560 M302 402 V560 M532 392 V560 M875 386 V560"/>
      <path d="M145 470 H195 M288 446 H344 M515 430 H587 M860 426 H915"/>
    </g>
  </g>

  <path d="M0 548 C180 526 288 554 438 536 C618 514 750 542 930 526 C1130 508 1320 526 1600 500 L1600 660 L0 660 Z" fill="#316f3e" opacity="0.72"/>
  <rect x="0" y="548" width="1600" height="108" fill="url(#water)" opacity="0.9"/>
  <g stroke="#d9ffff" stroke-linecap="round" opacity="0.42">
    <path d="M110 584 H390" stroke-width="4"/>
    <path d="M640 570 H920" stroke-width="3"/>
    <path d="M1090 604 H1460" stroke-width="5"/>
    <path d="M300 626 H650" stroke-width="2"/>
  </g>

  <path d="M0 650 C190 580 340 626 500 604 C730 570 874 646 1070 606 C1260 568 1420 612 1600 560 L1600 900 L0 900 Z" fill="url(#grass)"/>
  <path d="M0 742 C190 690 348 724 540 696 C750 666 950 732 1160 692 C1348 656 1486 700 1600 674 L1600 900 L0 900 Z" fill="#159444" opacity="0.66"/>
  <path d="M0 842 C220 798 430 846 650 806 C884 764 1110 842 1330 792 C1448 766 1530 780 1600 760 L1600 900 L0 900 Z" fill="#087232" opacity="0.5"/>

  <g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.78">
    <circle cx="156" cy="90" r="86" fill="url(#bubble)" stroke-width="3"/>
    <path d="M104 42 C78 72 68 108 78 142" stroke-width="7" opacity="0.58"/>
    <circle cx="1198" cy="662" r="78" fill="url(#bubble)" stroke-width="3"/>
    <path d="M1152 620 C1130 646 1124 680 1134 708" stroke-width="6" opacity="0.58"/>
    <circle cx="1405" cy="548" r="48" fill="url(#bubble)" stroke-width="2.5"/>
    <circle cx="1332" cy="724" r="58" fill="url(#bubble)" stroke-width="2.5"/>
  </g>

  <g transform="translate(1258 616) rotate(-12)">
    <path d="M0 0 C-46 -52 -94 -48 -104 -4 C-74 24 -36 24 0 0 Z" fill="url(#wing)" stroke="#14224d" stroke-width="5"/>
    <path d="M8 2 C50 -46 98 -38 104 8 C70 34 34 30 8 2 Z" fill="url(#wing)" stroke="#14224d" stroke-width="5"/>
    <ellipse cx="2" cy="10" rx="9" ry="28" fill="#17224d"/>
    <path d="M-2 -16 C-18 -34 -30 -36 -38 -44 M8 -16 C24 -34 36 -36 44 -44" fill="none" stroke="#17224d" stroke-width="4" stroke-linecap="round"/>
  </g>

  <g fill="#ffffff" opacity="0.86">
    <use href="#spark" transform="translate(1080 476) scale(0.72)"/>
    <use href="#spark" transform="translate(1184 732) scale(0.58)"/>
    <use href="#spark" transform="translate(1458 650) scale(0.48)"/>
    <use href="#spark" transform="translate(500 188) scale(0.44)"/>
    <use href="#spark" transform="translate(890 108) scale(0.5)"/>
  </g>
</svg>`;

const scene = `data:image/svg+xml,${encodeURIComponent(sceneSvg)}`;

export const AERO_WALLPAPER = "https://frutigeraeroarchive.org/images/introduction/asadal.jpg";

const shine = (top: string, upper: string, lower: string, bottom: string): string =>
  `linear-gradient(180deg, ${top} 0%, ${upper} 49%, ${lower} 50%, ${bottom} 100%)`;

const gel = shine("#ffffff", "#e4f5fc", "#bfe5f5", "#dcf4fc");
const gelHover = shine("#f6fdff", "#c8eefc", "#86d4f4", "#bdeafb");
const gelAqua = shine("#c6f3ff", "#5fcff5", "#14a6e6", "#43c4f2");
const gelEdge = "inset 0 1px 0 rgba(255, 255, 255, .95), inset 0 -1px 2px rgba(0, 90, 150, .18)";

const glass = `
  background:
    linear-gradient(115deg, transparent 18%, rgba(255, 255, 255, .22) 19%, transparent 30%, transparent 58%, rgba(255, 255, 255, .14) 59%, transparent 66%),
    linear-gradient(180deg, rgba(255, 255, 255, .72), rgba(214, 242, 252, .5) 40%, rgba(160, 222, 245, .46));
  border: 1px solid rgba(255, 255, 255, .85);
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, .35),
    inset 0 1px 0 #fff,
    0 0 0 1px rgba(0, 72, 120, .28),
    0 22px 50px -22px rgba(0, 50, 100, .6);
  -webkit-backdrop-filter: blur(18px) saturate(1.8);
  backdrop-filter: blur(18px) saturate(1.8);
`;

const titleBar = `
  background: ${shine("rgba(255, 255, 255, .85)", "rgba(206, 238, 252, .7)", "rgba(132, 205, 238, .62)", "rgba(180, 228, 248, .7)")};
  border-bottom: 1px solid rgba(0, 90, 150, .25);
  box-shadow: inset 0 1px 0 #fff, 0 1px 0 rgba(255, 255, 255, .6);
`;

const orb = (light: string, mid: string, deep: string, rim: string, glow: string): string => `
  position: relative;
  overflow: hidden;
  width: 40px;
  height: 40px;
  border: 1px solid ${rim};
  border-radius: 50%;
  background: radial-gradient(circle at 50% 78%, ${light} 0, ${mid} 42%, ${deep} 78%);
  color: #fff;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .35), 0 0 14px ${glow}, 0 3px 6px rgba(0, 40, 80, .35);
`;

const orbShine = `
  content: "";
  position: absolute;
  left: 14%;
  right: 14%;
  top: 4%;
  height: 48%;
  border-radius: 50% 50% 45% 45% / 70% 70% 30% 30%;
  background: linear-gradient(rgba(255, 255, 255, .95), rgba(255, 255, 255, .15));
  pointer-events: none;
`;

const gelButtons =
  "button:not([class]), button.primary, .icon-btn, .chip, .dock-btn, .pp-btn, .fb-pick, .blk-button, .set-discard, .fv-seg-btn, .dock-pills button, .auth button";
const gelHot = gelButtons
  .split(", ")
  .map((b) => `${b}:hover:not(:disabled), ${b}[aria-expanded=true]`)
  .join(", ");

export const frutigerAero = `
:root { --r-md: 12px; --r-lg: 18px; --r-xl: 24px; }
body { background: #2b8be0; }
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  background: url("${AERO_WALLPAPER}") center 62% / cover no-repeat, url("${scene}") center / cover no-repeat;
}
body::after {
  content: "";
  position: fixed;
  inset: -12vmax;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle at 9% 30%, transparent 0 4.5vmax, rgba(255, 255, 255, .7) 4.65vmax 4.85vmax, rgba(120, 220, 255, .28) 5vmax 5.6vmax, transparent 5.75vmax),
    radial-gradient(circle at 88% 70%, transparent 0 3vmax, rgba(255, 255, 255, .62) 3.12vmax 3.3vmax, rgba(120, 220, 255, .26) 3.45vmax 4vmax, transparent 4.15vmax),
    radial-gradient(circle at 64% 84%, transparent 0 2vmax, rgba(255, 255, 255, .6) 2.1vmax 2.26vmax, rgba(140, 255, 200, .24) 2.4vmax 2.8vmax, transparent 2.95vmax),
    radial-gradient(circle at 30% 72%, transparent 0 1.4vmax, rgba(255, 255, 255, .56) 1.5vmax 1.64vmax, transparent 1.8vmax);
  opacity: .8;
  animation: aero-bubbles 26s ease-in-out infinite alternate;
}
@keyframes aero-bubbles {
  from { transform: translate3d(-1.5vmax, 3vmax, 0); }
  to { transform: translate3d(1.5vmax, -3vmax, 0); }
}
@media (prefers-reduced-motion: reduce) {
  body::after { animation: none; }
}
* { scrollbar-color: #3fb6ea rgba(255, 255, 255, .25); }
::selection { background: rgba(51, 153, 255, .35); }

${gelButtons} {
  border: 1px solid #6fa9c9;
  background: ${gel};
  box-shadow: ${gelEdge}, 0 1px 2px rgba(0, 50, 90, .25);
  color: #0d3a58;
}
${gelHot} {
  border-color: #3c9bd2;
  background: ${gelHover};
  color: #052e4a;
  box-shadow: ${gelEdge}, 0 0 8px rgba(40, 190, 255, .7);
}
:is(${gelButtons}):active:not(:disabled) { background: ${shine("#bfe6f6", "#9dd8f1", "#74c6ec", "#a4dcf3")}; }
.msg .meta .copy-btn, .msg .meta .fork-btn, .msg .bubble .code-copy, .session-item .row-more, .attach-remove, .menu-aside {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
}
input[type=text], input[type=password], .session-search, .menu-search, .fb-new-input, .fb-path, .pp-name,
.dock-field :is(input:not([type=checkbox]), select, textarea) {
  border: 1px solid #8fb9d2;
  background: rgba(255, 255, 255, .85);
  box-shadow: inset 0 1px 2px rgba(0, 60, 100, .18);
}
input:focus, .session-search:focus-within, .dock-field :is(input, select, textarea):focus {
  border-color: #3c9bd2;
  box-shadow: inset 0 1px 2px rgba(0, 60, 100, .18), 0 0 6px rgba(40, 190, 255, .6);
}

.sidebar, .composer, .modal, .menu, .toast { ${glass} }
.modal, .menu { background: linear-gradient(180deg, rgba(255, 255, 255, .94), rgba(226, 245, 253, .9)); }
.sidebar-head { margin: 6px 6px 4px; padding-top: 8px; padding-bottom: 8px; border-radius: 24px 24px 10px 10px; ${titleBar} }
.sidebar .brand {
  color: #0a4f8a;
  font-weight: 700;
  letter-spacing: 0;
  text-shadow: 0 1px 0 #fff, 0 0 10px rgba(255, 255, 255, .9);
}
.chat-header { background: none; }
.chat-header .title-group {
  padding: 4px 14px;
  border: 1px solid rgba(255, 255, 255, .85);
  border-radius: 999px;
  ${titleBar}
  box-shadow: inset 0 1px 0 #fff, 0 0 0 1px rgba(0, 72, 120, .25), 0 4px 12px -4px rgba(0, 50, 100, .5);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
.chat-header .session-title, .md-h { color: #083e66; text-shadow: 0 1px 0 rgba(255, 255, 255, .7); }
.modal-head { margin: 6px 6px 0; padding: 10px 10px 10px 18px; border-radius: 18px 18px 6px 6px; ${titleBar} }
.modal-head h2 { color: #083e66; font-weight: 600; text-shadow: 0 0 8px #fff, 0 1px 0 #fff; }
.composer-wrap::before { display: none; }

.session-row { border: 1px solid transparent; color: #164d72; }
.hint.conn { color: #fff; text-shadow: 0 1px 2px rgba(0, 50, 100, .9); }
.session-row:hover {
  border-color: #a8d8f0;
  background: linear-gradient(180deg, rgba(250, 253, 255, .9), rgba(220, 241, 252, .8));
  color: #083e66;
}
.session-row.open {
  border-color: #6bb6e2;
  background: ${shine("#f2faff", "#d6effc", "#b3e1f8", "#cbebfb")};
  box-shadow: inset 0 1px 0 #fff, 0 0 6px rgba(40, 190, 255, .45);
  color: #052e4a;
}
.dot { box-shadow: inset 0 -2px 2px rgba(0, 0, 0, .2), inset 0 2px 1px rgba(255, 255, 255, .8), 0 0 6px rgba(80, 220, 255, .6); }

.landing {
  color: #fff;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 50, 110, .7), 0 0 24px rgba(0, 90, 180, .6);
}
.msg.assistant .bubble, .msg.system .bubble, .msg.tool .bubble {
  padding: 12px 18px;
  border: 1px solid rgba(255, 255, 255, .9);
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(255, 255, 255, .86), rgba(232, 247, 255, .74));
  box-shadow: inset 0 1px 0 #fff, 0 0 0 1px rgba(0, 72, 120, .18), 0 10px 26px -14px rgba(0, 50, 100, .6);
  -webkit-backdrop-filter: blur(14px) saturate(1.5);
  backdrop-filter: blur(14px) saturate(1.5);
}
.msg.system.bare .bubble { padding: 0 2px; border: none; background: none; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
.msg.user .bubble {
  border: 1px solid #2a8fc9;
  border-radius: 18px 18px 6px 18px;
  background: ${gelAqua};
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9), inset 0 0 0 1px rgba(255, 255, 255, .25), 0 0 12px rgba(40, 190, 255, .5), 0 6px 16px -8px rgba(0, 50, 100, .6);
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 60, 110, .65);
}
.msg.user .bubble a { color: #fff; }
.msg .meta { color: #fff; text-shadow: 0 1px 2px rgba(0, 50, 100, .8); }
.msg .bubble a { color: #0066cc; }
.msg .bubble pre, .dock-cmd, .dock-detail pre {
  border: 1px solid #0c4e7a;
  background: linear-gradient(180deg, #0f5d8f, #073457);
  color: #e6faff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .3), inset 0 18px 18px -18px rgba(255, 255, 255, .35);
}
.msg .bubble pre code { color: inherit; }
.msg .bubble p > code, .msg .bubble code.inline { border: 1px solid #b6dcef; background: #eaf7fd; color: #0a4f7c; }
.msg .bubble .md-quote { border-left-color: #2fb3ea; color: #2a5f80; }
.md-table, .part-row[open] .body, .sub-card, .part-file, .attach-chip {
  border-color: #a8d3ea;
  background: rgba(244, 251, 255, .78);
  box-shadow: inset 0 1px 0 #fff;
}
.part-row[open] .body { border-radius: 12px; padding: 10px 12px; margin-left: 0; border-left: 1px solid #a8d3ea; }
.divider span { background: ${gel}; border: 1px solid #9cc8df; }
.file-link, .stream-link { border-color: #9cc8df; background: ${gel}; box-shadow: inset 0 1px 0 #fff; }

.composer:focus-within {
  border-color: #fff;
  box-shadow: inset 0 1px 0 #fff, 0 0 0 1px rgba(0, 110, 180, .5), 0 0 16px rgba(40, 190, 255, .7), 0 22px 50px -22px rgba(0, 50, 100, .6);
}
.composer textarea { color: #062f4c; }
.composer textarea::placeholder { color: #5585a3; }
.composer .send, .composer .stop { ${orb("#7ff0ff", "#0a9fe6", "#004f9e", "#003f7a", "rgba(40, 190, 255, .7)")} }
.composer .stop { background: radial-gradient(circle at 50% 78%, #ffb38a 0, #f2502c 42%, #9e1a08 78%); border-color: #7a1205; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .35), 0 0 14px rgba(255, 110, 60, .7), 0 3px 6px rgba(80, 20, 0, .35); }
.composer .send::before, .composer .stop::before { ${orbShine} }
.composer .send .icon, .composer .stop .icon { position: relative; z-index: 1; filter: drop-shadow(0 1px 1px rgba(0, 40, 90, .7)); }
.composer .send:hover:not(:disabled) { background: radial-gradient(circle at 50% 78%, #b4f8ff 0, #22b8f5 42%, #0062bd 78%); color: #fff; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .4), 0 0 20px rgba(60, 210, 255, .95), 0 3px 6px rgba(0, 40, 80, .35); }
.composer .send:disabled { background: radial-gradient(circle at 50% 78%, #f4fbff 0, #b9d6e4 42%, #7fa3b8 78%); border-color: #6f93a8; color: #fff; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .4); }
.dock-btn.primary, .dock-pills button[aria-pressed=true] {
  border-color: #2a8fc9;
  background: ${gelAqua};
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 60, 110, .65);
}
.drop-overlay { background: rgba(225, 246, 255, .9); }

.modal-backdrop { background: rgba(10, 60, 110, .3); }
.menu-item:hover, .menu-item:focus-visible, .menu-row:hover, .menu-row:focus-within, .settings-tab:hover, .settings-nav-row:hover {
  background: linear-gradient(180deg, rgba(250, 253, 255, .95), rgba(214, 239, 252, .9));
  box-shadow: inset 0 0 0 1px #a8d8f0;
}
.settings-tab[aria-selected=true], .menu-item.selected {
  background: ${shine("#f2faff", "#d6effc", "#b3e1f8", "#cbebfb")};
  box-shadow: inset 0 0 0 1px #6bb6e2, inset 0 1px 0 #fff;
  color: #052e4a;
}
.context-bar .tip { background: rgba(240, 250, 255, .95); }
`;
