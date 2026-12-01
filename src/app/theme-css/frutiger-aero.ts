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

const glass = `
  background:
    linear-gradient(135deg, rgba(255, 255, 255, .88), rgba(255, 255, 255, .26) 24%, rgba(255, 255, 255, 0) 46%),
    linear-gradient(180deg, rgba(238, 253, 255, .7), rgba(149, 220, 241, .44));
  border: 1px solid rgba(255, 255, 255, .78);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .95),
    inset 0 -1px 0 rgba(42, 157, 204, .16),
    0 24px 56px -26px rgba(0, 93, 145, .48);
  -webkit-backdrop-filter: blur(24px) saturate(1.65);
  backdrop-filter: blur(24px) saturate(1.65);
`;

export const frutigerAero = `
:root { --r-md: 16px; --r-lg: 24px; --r-xl: 34px; }
body { background: #78c9ef; }
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  background: url("${scene}") center / cover no-repeat;
}
body::after {
  content: "";
  position: fixed;
  inset: -12vmax;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle at 9% 18%, transparent 0 4.5vmax, rgba(255, 255, 255, .72) 4.65vmax 4.85vmax, rgba(89, 220, 255, .34) 5vmax 5.65vmax, transparent 5.8vmax),
    radial-gradient(circle at 89% 28%, transparent 0 3vmax, rgba(255, 255, 255, .62) 3.12vmax 3.3vmax, rgba(89, 220, 255, .3) 3.45vmax 4vmax, transparent 4.15vmax),
    radial-gradient(circle at 72% 82%, transparent 0 5.2vmax, rgba(255, 255, 255, .62) 5.35vmax 5.55vmax, rgba(95, 255, 215, .28) 5.7vmax 6.45vmax, transparent 6.6vmax),
    radial-gradient(circle at 24% 76%, transparent 0 2.4vmax, rgba(255, 255, 255, .56) 2.52vmax 2.7vmax, rgba(89, 220, 255, .26) 2.86vmax 3.35vmax, transparent 3.5vmax),
    radial-gradient(circle at 52% 8%, rgba(255, 255, 255, .92), transparent .28vmax),
    radial-gradient(circle at 78% 54%, rgba(255, 255, 255, .82), transparent .24vmax),
    radial-gradient(circle at 18% 48%, rgba(255, 255, 255, .72), transparent .22vmax);
  opacity: .72;
  animation: aero-bubbles 24s ease-in-out infinite alternate;
}
@keyframes aero-bubbles {
  from { transform: translate3d(-1vmax, 2vmax, 0) scale(1.02); }
  to { transform: translate3d(1.6vmax, -2.4vmax, 0) scale(1.06); }
}
@media (prefers-reduced-motion: reduce) {
  body::after { animation: none; }
}
* { scrollbar-color: rgba(0, 143, 205, .72) rgba(255, 255, 255, .18); }
::selection { background: rgba(0, 174, 239, .3); }

button {
  border-color: rgba(255, 255, 255, .78);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .9), rgba(202, 240, 250, .58) 48%, rgba(123, 205, 231, .54));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .95),
    inset 0 -1px 0 rgba(0, 128, 190, .14),
    0 5px 14px -7px rgba(0, 91, 142, .45);
  color: #174f70;
}
button:hover { background: linear-gradient(180deg, rgba(255, 255, 255, .96), rgba(215, 248, 255, .66) 48%, rgba(137, 218, 240, .6)); }
input[type=text], input[type=password], .session-search, .menu-search, .fb-new-input, .fb-path, .pp-name,
.dock-field :is(input:not([type=checkbox]), select, textarea) {
  border-color: rgba(255, 255, 255, .78);
  background: rgba(255, 255, 255, .52);
  box-shadow: inset 0 1px 3px rgba(0, 102, 160, .12), inset 0 -1px 0 rgba(255, 255, 255, .75);
}
input:focus, .dock-field :is(input, select, textarea):focus { border-color: rgba(0, 159, 227, .6); }

.sidebar, .composer, .modal, .menu, .toast {
  ${glass}
}
.sidebar {
  border-radius: 34px;
  background:
    radial-gradient(circle at 22% 9%, rgba(255, 255, 255, .95) 0 1px, transparent 3px),
    radial-gradient(circle at 78% 24%, rgba(255, 255, 255, .78) 0 1px, transparent 3px),
    radial-gradient(circle at 34% 72%, rgba(255, 255, 255, .64) 0 1px, transparent 3px),
    linear-gradient(135deg, rgba(255, 255, 255, .9), rgba(255, 255, 255, .24) 24%, rgba(255, 255, 255, 0) 46%),
    linear-gradient(180deg, rgba(237, 253, 255, .7), rgba(139, 216, 239, .44));
}
.sidebar .brand {
  color: #006fbd;
  font-weight: 800;
  letter-spacing: -.03em;
  text-shadow: 0 1px 0 #fff, 0 0 18px rgba(63, 213, 255, .46);
}
.chat-header { background: linear-gradient(rgba(159, 224, 247, .76), rgba(159, 224, 247, 0)); }
.chat-header .session-title, .modal-head h2, .md-h {
  color: #074f79;
  text-shadow: 0 1px 0 rgba(255, 255, 255, .62);
}
.composer-wrap::before { display: none; }

.session-row { border: 1px solid transparent; color: #2d6888; }
.session-row:hover {
  border-color: rgba(255, 255, 255, .52);
  background: linear-gradient(180deg, rgba(255, 255, 255, .48), rgba(172, 229, 245, .28));
  color: #074f79;
}
.session-row.open {
  border-color: rgba(255, 255, 255, .78);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .82), rgba(154, 226, 246, .48));
  box-shadow: inset 0 1px 0 #fff, 0 6px 18px -10px rgba(0, 99, 150, .42);
  color: #064b73;
}
.dot {
  box-shadow:
    inset -1px -1px 2px rgba(0, 70, 120, .22),
    inset 1px 1px 2px rgba(255, 255, 255, .72),
    0 0 8px rgba(72, 224, 255, .38);
}

.landing {
  color: #005e99;
  font-weight: 700;
  text-shadow: 0 2px 0 rgba(255, 255, 255, .64), 0 14px 34px rgba(0, 91, 150, .34);
}
.msg.assistant .bubble, .msg.system .bubble, .msg.tool .bubble {
  padding: 12px 18px;
  border: 1px solid rgba(255, 255, 255, .64);
  border-radius: 22px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, .76), rgba(255, 255, 255, .22) 34%, rgba(218, 248, 255, .2)),
    rgba(228, 249, 255, .44);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .86), 0 12px 34px -20px rgba(0, 91, 142, .46);
  -webkit-backdrop-filter: blur(15px) saturate(1.35);
  backdrop-filter: blur(15px) saturate(1.35);
}
.msg.system.bare .bubble {
  padding: 0 2px;
  border: none;
  background: none;
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.msg.user .bubble {
  border: 1px solid rgba(255, 255, 255, .78);
  border-radius: 24px;
  border-bottom-right-radius: 10px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, .86), rgba(255, 255, 255, .18) 32%, rgba(52, 214, 242, .12) 58%),
    linear-gradient(180deg, rgba(108, 231, 255, .8), rgba(0, 158, 216, .56));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .94),
    inset 0 -1px 0 rgba(0, 97, 164, .18),
    0 14px 30px -14px rgba(0, 104, 158, .52);
  color: #073b59;
}
.msg .meta { color: rgba(21, 91, 125, .72); text-shadow: 0 1px 0 rgba(255, 255, 255, .48); }
.msg .bubble a { color: #0079c7; }
.msg .bubble pre, .dock-cmd, .dock-detail pre {
  border-color: rgba(255, 255, 255, .36);
  background: linear-gradient(180deg, rgba(5, 92, 134, .92), rgba(0, 55, 92, .94));
  color: #e7fcff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 10px 26px -16px rgba(0, 60, 100, .55);
}
.msg .bubble pre code { color: inherit; }
.msg .bubble p > code, .msg .bubble code.inline {
  border: 1px solid rgba(255, 255, 255, .68);
  background: rgba(255, 255, 255, .52);
  color: #075179;
}
.msg .bubble .md-quote { border-left-color: #25c7ef; color: #2b6887; }
.md-table, .part-row[open] .body, .sub-card, .part-file, .attach-chip {
  border-color: rgba(255, 255, 255, .62);
  background: rgba(238, 252, 255, .48);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .78);
}
.part-row[open] .body { border-radius: 14px; padding: 10px 12px; margin-left: 0; border-left: 1px solid rgba(255, 255, 255, .62); }
.divider span { background: rgba(255, 255, 255, .55); border: 1px solid rgba(255, 255, 255, .58); }

.composer {
  border-radius: 34px;
  overflow: hidden;
}
.composer:focus-within {
  border-color: rgba(0, 174, 239, .52);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .95),
    inset 0 -1px 0 rgba(42, 157, 204, .16),
    0 24px 56px -26px rgba(0, 93, 145, .48),
    0 0 0 4px rgba(63, 213, 255, .18);
}
.composer textarea { color: #073b59; }
.composer textarea::placeholder { color: rgba(31, 111, 148, .56); }
.composer .send:not(:disabled) {
  border-color: rgba(255, 255, 255, .8);
  background: linear-gradient(180deg, #92f1ff 0%, #18b7ec 48%, #0075c8 100%);
  color: #fff;
  text-shadow: 0 1px 1px rgba(0, 74, 125, .5);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .86),
    inset 0 -2px 3px rgba(0, 69, 132, .24),
    0 8px 20px -6px rgba(0, 139, 205, .72);
}
.composer .send:hover:not(:disabled) { filter: saturate(1.12) brightness(1.04); }
.composer .send:disabled {
  background: linear-gradient(180deg, rgba(255, 255, 255, .78), rgba(174, 224, 238, .5));
  color: rgba(34, 107, 139, .45);
}
.dock-btn.primary {
  border-color: rgba(255, 255, 255, .78);
  background: linear-gradient(180deg, #79e9ff, #00a4df 52%, #0070bd);
  color: #fff;
  text-shadow: 0 1px 1px rgba(0, 74, 125, .48);
}
.drop-overlay { background: rgba(219, 249, 255, .82); }

.modal-backdrop { background: rgba(42, 146, 196, .24); }
.menu-item:hover, .menu-item:focus-visible, .menu-row:hover, .menu-row:focus-within,
.settings-tab:hover, .settings-nav-row:hover { background: rgba(255, 255, 255, .42); }
.settings-tab[aria-selected=true], .menu-item.selected {
  background: linear-gradient(180deg, rgba(255, 255, 255, .72), rgba(151, 224, 246, .34));
  color: #064b73;
}
.file-link, .stream-link {
  border-color: rgba(255, 255, 255, .66);
  background: rgba(255, 255, 255, .46);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .74);
}
.context-bar .tip { background: rgba(232, 251, 255, .82); }
`;
