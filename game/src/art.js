// Hand-drawn SVG artwork: card motifs, creatures, the keeper, map icons.
// No emoji, no external images — every shape is authored here.

const P = {
  gold: '#f2c14e', ember: '#ff8a3d', flame: '#ffb347', cream: '#f7ead2',
  teal: '#2e7f86', deep: '#12333d', ink: '#0b1e26', rust: '#c1553b',
  bone: '#e8ddc4', mist: '#9fc6c9', violet: '#7a5fa8', green: '#6fae6a',
};

function wrap(inner, vb = '0 0 100 100') {
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

// ---- card motifs (drawn in a 100x100 box) ----
const MOTIFS = {
  lantern: `<path d="M50 8v10M38 18h24l4 10H34z" fill="${P.teal}"/><rect x="36" y="28" width="28" height="44" rx="6" fill="#1d4a55" stroke="${P.gold}" stroke-width="3"/><path d="M50 40c7 9 9 14 0 24-9-10-7-15 0-24z" fill="${P.flame}"/><circle cx="50" cy="57" r="5" fill="#fff3cf"/><path d="M34 78h32l-4 10H38z" fill="${P.teal}"/>`,
  shield: `<path d="M50 8l34 10v28c0 24-15 38-34 46C31 84 16 70 16 46V18z" fill="#26586b" stroke="${P.gold}" stroke-width="3"/><path d="M50 18l24 7v21c0 18-10 29-24 36-14-7-24-18-24-36V25z" fill="#33748c"/><path d="M50 30c6 8 7 12 0 20-7-8-6-12 0-20z" fill="${P.flame}"/>`,
  flame: `<path d="M50 6c4 18 24 26 24 48a24 24 0 1 1-48 0c0-10 5-16 10-24 2 7 6 10 10 12-2-14 0-26 4-36z" fill="${P.ember}"/><path d="M50 44c6 8 12 12 12 22a12 12 0 1 1-24 0c0-8 6-13 12-22z" fill="${P.flame}"/><circle cx="50" cy="72" r="6" fill="#fff3cf"/>`,
  arc: `<path d="M14 78a44 44 0 0 1 72 0" fill="none" stroke="${P.flame}" stroke-width="7" stroke-linecap="round"/><path d="M26 78a32 32 0 0 1 48 0" fill="none" stroke="${P.gold}" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="82" r="7" fill="${P.cream}"/>`,
  twin: `<path d="M34 22c6 8 7 13 0 22-7-9-6-14 0-22zM66 22c6 8 7 13 0 22-7-9-6-14 0-22z" fill="${P.flame}"/><rect x="28" y="46" width="12" height="34" rx="3" fill="${P.cream}"/><rect x="60" y="46" width="12" height="34" rx="3" fill="${P.cream}"/><path d="M20 84h60" stroke="${P.teal}" stroke-width="6" stroke-linecap="round"/>`,
  veil: `<path d="M18 14c14 10 50 10 64 0-4 30-10 52-32 72C28 66 22 44 18 14z" fill="#3a5f74" opacity=".92"/><path d="M32 30c10 6 26 6 36 0M36 50c8 5 20 5 28 0" stroke="${P.mist}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  shears: `<circle cx="30" cy="76" r="11" fill="none" stroke="${P.gold}" stroke-width="5"/><circle cx="70" cy="76" r="11" fill="none" stroke="${P.gold}" stroke-width="5"/><path d="M36 66L72 14M64 66L28 14" stroke="${P.cream}" stroke-width="6" stroke-linecap="round"/>`,
  bell: `<path d="M50 10a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" fill="${P.gold}"/><path d="M50 22c16 0 24 12 24 30l6 16H20l6-16c0-18 8-30 24-30z" fill="#c99a3a"/><path d="M32 68h36" stroke="#8a6520" stroke-width="5"/><circle cx="50" cy="80" r="8" fill="${P.gold}"/>`,
  wrap: `<rect x="14" y="26" width="72" height="52" rx="8" fill="#5a6e4e"/><path d="M14 44h72M14 62h72M38 26v52M62 26v52" stroke="#42543a" stroke-width="5"/><path d="M14 26l72 52M86 26L14 78" stroke="${P.gold}" stroke-width="3" opacity=".7"/>`,
  jar: `<path d="M34 16h32l4 12v50a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10V28z" fill="#274b57" stroke="${P.mist}" stroke-width="3"/><circle cx="42" cy="56" r="7" fill="${P.flame}"/><circle cx="58" cy="44" r="5" fill="${P.ember}"/><circle cx="56" cy="68" r="6" fill="${P.gold}"/><rect x="32" y="8" width="36" height="9" rx="3" fill="${P.teal}"/>`,
  eye: `<path d="M6 50c14-22 30-32 44-32s30 10 44 32c-14 22-30 32-44 32S20 72 6 50z" fill="${P.cream}"/><circle cx="50" cy="50" r="17" fill="${P.rust}"/><circle cx="50" cy="50" r="8" fill="${P.ink}"/><path d="M50 8v12M18 20l8 10M82 20l-8 10" stroke="${P.gold}" stroke-width="5" stroke-linecap="round"/>`,
  flask: `<path d="M42 10h16v14l14 22a18 18 0 0 1-15 28H43a18 18 0 0 1-15-28l14-22z" fill="#2b5a63" stroke="${P.mist}" stroke-width="3"/><path d="M34 58h32a16 16 0 0 1-13 16h-6a16 16 0 0 1-13-16z" fill="${P.flame}"/><rect x="40" y="4" width="20" height="8" rx="2" fill="${P.gold}"/>`,
  hook: `<path d="M62 8v46a20 20 0 1 1-38-8" fill="none" stroke="${P.cream}" stroke-width="8" stroke-linecap="round"/><path d="M62 8l14 16-20 4z" fill="${P.gold}"/><path d="M20 30c8 4 12 10 14 18" stroke="${P.teal}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  wall: `<rect x="10" y="30" width="80" height="48" rx="6" fill="#7a6a4f"/><path d="M10 46h80M10 62h80M34 30v16M62 30v16M48 46v16M76 46v16M34 62v16M62 62v16" stroke="#57492f" stroke-width="4"/><path d="M16 30c6-8 14-10 20-4M64 26c8-6 16-4 20 4" stroke="${P.mist}" stroke-width="4" fill="none"/>`,
  flare: `<path d="M50 92L38 46h24z" fill="${P.rust}"/><path d="M50 6l6 18 18-6-12 15 16 10-19 3 6 17-15-12-15 12 6-17-19-3 16-10-12-15 18 6z" fill="${P.flame}"/><circle cx="50" cy="34" r="8" fill="#fff3cf"/>`,
  heart: `<path d="M50 86C20 64 12 46 12 32a19 19 0 0 1 38-6 19 19 0 0 1 38 6c0 14-8 32-38 54z" fill="${P.rust}"/><path d="M50 38c6 8 8 12 0 22-8-10-6-14 0-22z" fill="${P.flame}"/>`,
  drop: `<path d="M50 6c12 20 26 34 26 52a26 26 0 1 1-52 0c0-18 14-32 26-52z" fill="${P.gold}"/><path d="M38 58a12 14 0 0 0 10 18" stroke="#fff3cf" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  moth: `<ellipse cx="50" cy="56" rx="7" ry="24" fill="#5a4a6e"/><path d="M44 40C26 18 6 22 10 42c3 16 22 20 34 12M56 40c18-22 38-18 34 2-3 16-22 20-34 12M44 62c-16 4-26 16-20 26 5 8 16 2 20-8M56 62c16 4 26 16 20 26-5 8-16 2-20-8" fill="#a58ac2"/><circle cx="50" cy="30" r="8" fill="#5a4a6e"/><path d="M46 24C40 14 32 10 26 12M54 24c6-10 14-14 20-12" stroke="#5a4a6e" stroke-width="4" fill="none"/>`,
  wave: `<path d="M6 66c14-26 30-34 46-26 14 7 16 22 8 32-6 8-18 8-24 0" fill="none" stroke="${P.ember}" stroke-width="9" stroke-linecap="round"/><path d="M10 84c16-10 30-12 44-6M56 30c10-12 24-16 38-12" stroke="${P.flame}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  leap: `<path d="M12 84h34l10-22 14 10 18-26" fill="none" stroke="${P.mist}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="88" cy="40" r="8" fill="${P.gold}"/><path d="M12 92h76" stroke="${P.teal}" stroke-width="5" stroke-linecap="round"/>`,
  moon: `<path d="M66 8a38 38 0 1 0 26 58A44 44 0 0 1 66 8z" fill="${P.gold}"/><path d="M74 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="${P.cream}"/>`,
  siphon: `<path d="M26 14h20v34a14 14 0 0 0 28 0V30" fill="none" stroke="${P.mist}" stroke-width="9" stroke-linecap="round"/><path d="M74 16l8 16-18-2z" fill="${P.gold}"/><circle cx="36" cy="76" r="12" fill="${P.rust}"/>`,
  pyre: `<path d="M22 88l56-18M78 88L22 70M30 92l40-30M70 92L30 62" stroke="#7a5230" stroke-width="8" stroke-linecap="round"/><path d="M50 8c4 16 20 22 20 40a20 20 0 1 1-40 0c0-8 4-13 8-19 2 6 5 8 8 10-1-12 1-23 4-31z" fill="${P.ember}"/><path d="M50 40c5 7 9 10 9 17a9 9 0 1 1-18 0c0-7 4-10 9-17z" fill="${P.flame}"/>`,
  weight: `<circle cx="50" cy="26" r="10" fill="none" stroke="${P.gold}" stroke-width="6"/><path d="M36 40h28l10 44a8 8 0 0 1-8 10H34a8 8 0 0 1-8-10z" fill="#46586b"/><path d="M40 64h20" stroke="${P.mist}" stroke-width="6" stroke-linecap="round"/>`,
  wind: `<path d="M12 34h44a12 12 0 1 0-12-12M8 54h58a12 12 0 1 1-12 12M14 74h30" fill="none" stroke="${P.mist}" stroke-width="7" stroke-linecap="round"/>`,
  greatbell: `<path d="M50 4v10M50 14c20 0 30 14 30 36l8 20H12l8-20c0-22 10-36 30-36z" fill="#d9a83f"/><path d="M28 70h44" stroke="#8a6520" stroke-width="6"/><circle cx="50" cy="84" r="9" fill="${P.gold}"/><path d="M50 26c5 7 6 10 0 17-6-7-5-10 0-17z" fill="${P.ember}"/>`,
  everflame: `<circle cx="50" cy="54" r="36" fill="none" stroke="${P.gold}" stroke-width="4" stroke-dasharray="6 7"/><path d="M50 18c4 15 18 21 18 37a18 18 0 1 1-36 0c0-8 4-12 8-18 2 5 4 7 7 9-1-11 1-21 3-28z" fill="${P.flame}"/><circle cx="50" cy="62" r="7" fill="#fff3cf"/>`,
  sunrise: `<path d="M22 74a28 28 0 0 1 56 0z" fill="${P.flame}"/><path d="M50 22V8M24 34L14 24M76 34l10-10M8 74h84M16 88h68" stroke="${P.gold}" stroke-width="6" stroke-linecap="round"/>`,
  lens: `<circle cx="44" cy="44" r="30" fill="#bfe3e8" opacity=".55" stroke="${P.gold}" stroke-width="6"/><path d="M66 66l24 24" stroke="#7a5230" stroke-width="11" stroke-linecap="round"/><path d="M30 34a18 18 0 0 1 12-10" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  immolate: `<path d="M50 4c6 20 30 28 30 54a30 30 0 1 1-60 0c0-12 6-20 13-29 2 8 7 12 12 14-3-16-1-30 5-39z" fill="${P.rust}"/><path d="M50 38c8 10 15 15 15 27a15 15 0 1 1-30 0c0-10 7-16 15-27z" fill="${P.ember}"/><circle cx="50" cy="72" r="7" fill="#fff3cf"/>`,
};

export function motifSvg(motif) { return wrap(MOTIFS[motif] || MOTIFS.lantern); }

// ---- creatures (200x200 box) ----
const CREATURES = {
  gull: `<ellipse cx="100" cy="118" rx="52" ry="40" fill="#cfd8d4"/><path d="M58 104C30 78 14 84 8 108c22 12 40 14 56 8M142 104c28-26 44-20 50 4-22 12-40 14-56 8" fill="#9fb3ae"/><circle cx="100" cy="74" r="30" fill="#e6edea"/><path d="M100 84l34 8-32 12z" fill="${P.gold}"/><circle cx="90" cy="68" r="6" fill="${P.ink}"/><circle cx="114" cy="68" r="6" fill="${P.ink}"/><path d="M76 52c8-8 18-10 26-6M84 150l-6 26M116 150l6 26" stroke="#8aa39d" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  rat: `<ellipse cx="104" cy="128" rx="58" ry="36" fill="#6e6259"/><path d="M48 128C24 118 10 128 6 150c18 6 34 2 46-8" fill="none" stroke="#b08d7d" stroke-width="8" stroke-linecap="round"/><circle cx="150" cy="108" r="30" fill="#7d6f64"/><circle cx="132" cy="82" r="14" fill="#7d6f64"/><circle cx="132" cy="82" r="7" fill="#c9a294"/><path d="M172 116l22 6-20 10z" fill="#c9a294"/><circle cx="156" cy="102" r="6" fill="#ff5a4e"/><path d="M168 130l4 14M178 128l2 12" stroke="${P.cream}" stroke-width="5"/><path d="M76 158v18M128 158v18" stroke="#574c44" stroke-width="9" stroke-linecap="round"/>`,
  crab: `<path d="M100 84V62" stroke="#8f3d2c" stroke-width="6"/><rect x="88" y="34" width="24" height="30" rx="5" fill="#1d4a55" stroke="${P.gold}" stroke-width="3"/><path d="M100 42c4 5 5 8 0 14-5-6-4-9 0-14z" fill="${P.flame}"/><ellipse cx="100" cy="122" rx="56" ry="42" fill="#b0503a"/><path d="M56 104a52 40 0 0 1 88 0" fill="#c65f45"/><circle cx="78" cy="66" r="12" fill="${P.cream}"/><circle cx="122" cy="66" r="12" fill="${P.cream}"/><circle cx="78" cy="66" r="6" fill="${P.ink}"/><circle cx="122" cy="66" r="6" fill="${P.ink}"/><path d="M78 84v18M122 84v18" stroke="#8f3d2c" stroke-width="8"/><path d="M44 104C18 92 8 66 24 48c16-16 40-4 42 16 1 16-10 24-24 22M156 104c26-12 36-38 20-56-16-16-40-4-42 16-1 16 10 24 24 22" fill="#c65f45"/><path d="M50 150l-30 24M72 160l-16 26M150 150l30 24M128 160l16 26" stroke="#8f3d2c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M84 128c6-8 26-8 32 0" stroke="#7c3324" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  eel: `<path d="M30 150c30-64 62-96 108-104 26-4 40 12 34 30-6 20-34 24-52 12" fill="none" stroke="#3f7d6b" stroke-width="34" stroke-linecap="round"/><path d="M30 150c30-64 62-96 108-104" fill="none" stroke="#57a184" stroke-width="14" stroke-linecap="round"/><circle cx="150" cy="66" r="7" fill="#ffe28a"/><path d="M168 84l14 4-12 8" fill="${P.cream}"/><path d="M66 108l-18-20M96 84l-10-26" stroke="#2c5c4e" stroke-width="9" stroke-linecap="round"/><circle cx="58" cy="128" r="5" fill="#ffe28a" opacity=".8"/><circle cx="88" cy="100" r="5" fill="#ffe28a" opacity=".8"/>`,
  wisp: `<path d="M100 22c34 30 48 54 48 84a48 48 0 1 1-96 0c0-30 14-54 48-84z" fill="#7fc4c9" opacity=".88"/><path d="M100 52c20 18 28 34 28 52a28 28 0 1 1-56 0c0-18 8-34 28-52z" fill="#b7e2e4" opacity=".9"/><circle cx="84" cy="104" r="7" fill="${P.deep}"/><circle cx="116" cy="104" r="7" fill="${P.deep}"/><path d="M88 128c8 6 16 6 24 0" stroke="${P.deep}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="52" cy="66" r="6" fill="#b7e2e4"/><circle cx="152" cy="84" r="5" fill="#b7e2e4"/>`,
  keeper: `<path d="M100 18c30 0 44 24 44 52l14 96H42l14-96c0-28 14-52 44-52z" fill="#2c3e50"/><path d="M100 18c30 0 44 24 44 52l4 28H52l4-28c0-28 14-52 44-52z" fill="#3a5068"/><ellipse cx="100" cy="76" rx="26" ry="30" fill="#101c26"/><circle cx="90" cy="72" r="5" fill="${P.flame}"/><circle cx="110" cy="72" r="5" fill="${P.flame}"/><path d="M58 118l-26 44M142 118l26 44" stroke="#2c3e50" stroke-width="16" stroke-linecap="round"/><rect x="150" y="150" width="30" height="40" rx="6" fill="#1d4a55" stroke="${P.gold}" stroke-width="4"/><path d="M165 160c5 7 6 10 0 18-6-8-5-11 0-18z" fill="${P.flame}"/><path d="M70 166h60" stroke="${P.gold}" stroke-width="5"/>`,
  bat: `<path d="M88 92C56 58 22 56 8 82c16 2 22 10 24 22 12-8 24-6 34 4M112 92c32-34 66-36 80-10-16 2-22 10-24 22-12-8-24-6-34 4" fill="#4a3f63"/><ellipse cx="100" cy="118" rx="30" ry="38" fill="#5d4f7d"/><path d="M82 84l-8-28 24 16M118 84l8-28-24 16" fill="#5d4f7d"/><circle cx="89" cy="108" r="6" fill="#ffcf5e"/><circle cx="111" cy="108" r="6" fill="#ffcf5e"/><path d="M90 128l4 12 6-10 6 10 4-12" fill="${P.cream}"/>`,
  knight: `<path d="M100 16l52 18v54c0 42-24 66-52 80C72 154 48 130 48 88V34z" fill="#5d6b5a"/><path d="M100 30l38 13v45c0 32-17 51-38 62-21-11-38-30-38-62V43z" fill="#75856e"/><rect x="70" y="66" width="60" height="12" rx="6" fill="${P.ink}"/><circle cx="88" cy="72" r="4" fill="${P.flame}"/><circle cx="112" cy="72" r="4" fill="${P.flame}"/><circle cx="66" cy="44" r="10" fill="#a8b39a"/><circle cx="136" cy="52" r="8" fill="#a8b39a"/><circle cx="58" cy="112" r="9" fill="#a8b39a"/><circle cx="142" cy="120" r="11" fill="#a8b39a"/><path d="M100 96v40M82 116h36" stroke="${P.gold}" stroke-width="6"/>`,
  witch: `<path d="M100 8l34 62H66z" fill="#33555e"/><ellipse cx="100" cy="76" rx="58" ry="13" fill="#26434b"/><circle cx="100" cy="102" r="30" fill="#b7c9b8"/><path d="M72 96c-6 44 2 70 16 84M128 96c6 44-2 70-16 84" stroke="#8fae9d" stroke-width="13" fill="none"/><circle cx="89" cy="98" r="5" fill="${P.deep}"/><circle cx="111" cy="98" r="5" fill="${P.deep}"/><path d="M88 118c8 5 16 5 24 0" stroke="${P.deep}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M62 180c10-34 24-50 38-50s28 16 38 50z" fill="#33555e"/><path d="M148 128l34-52" stroke="#7a5230" stroke-width="8" stroke-linecap="round"/><circle cx="186" cy="68" r="12" fill="#7fc4c9"/>`,
  admiral: `<path d="M100 78c38 0 56 30 62 102H38c6-72 24-102 62-102z" fill="#243447"/><path d="M56 96l44 30 44-30-8 84H64z" fill="#2e4258"/><ellipse cx="52" cy="104" rx="20" ry="12" fill="#c99a3a"/><ellipse cx="148" cy="104" rx="20" ry="12" fill="#c99a3a"/><path d="M70 118c4 34 14 52 30 62 16-10 26-28 30-62-18 12-42 12-60 0z" fill="#e3ddcc"/><ellipse cx="100" cy="88" rx="29" ry="32" fill="#c8b490"/><path d="M38 62c18-26 106-26 124 0-20 12-42 16-62 16S58 74 38 62z" fill="#16222f"/><path d="M62 44c10-16 66-16 76 0-24 8-52 8-76 0z" fill="#1e3042"/><path d="M44 60c36 12 76 12 112 0" stroke="${P.gold}" stroke-width="6" fill="none"/><circle cx="100" cy="40" r="8" fill="${P.gold}"/><circle cx="88" cy="84" r="6" fill="#0e1a24"/><circle cx="112" cy="84" r="6" fill="#7fc4c9"/><path d="M76 72l20 5M124 72l-20 5" stroke="#5a4a33" stroke-width="7" stroke-linecap="round"/><path d="M84 106c10 6 22 6 32 0" stroke="#8a7a5c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M44 132l-28 42M156 132l32-36" stroke="#243447" stroke-width="19" stroke-linecap="round"/><path d="M186 94l8-50" stroke="${P.cream}" stroke-width="7" stroke-linecap="round"/><path d="M176 100h22" stroke="${P.gold}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="186" r="8" fill="${P.gold}"/>`,
};

export function creatureSvg(art) { return wrap(CREATURES[art] || CREATURES.gull, '0 0 200 200'); }

export function keeperSvg() {
  return wrap(`
  <path d="M100 26c28 0 42 22 42 48l16 104H42l16-104c0-26 14-48 42-48z" fill="#7a4a2e"/>
  <path d="M100 26c28 0 42 22 42 48l5 34H53l5-34c0-26 14-48 42-48z" fill="#96603a"/>
  <ellipse cx="100" cy="82" rx="27" ry="31" fill="#e9c39a"/>
  <path d="M73 78c2-26 14-38 27-38s25 12 27 38c-8-14-16-20-27-20s-19 6-27 20z" fill="#4a3220"/>
  <circle cx="90" cy="84" r="4.5" fill="#2b1c10"/><circle cx="110" cy="84" r="4.5" fill="#2b1c10"/>
  <path d="M91 102c6 4 12 4 18 0" stroke="#8a5a3a" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M60 122l-30 42M140 122l34 30" stroke="#7a4a2e" stroke-width="17" stroke-linecap="round"/>
  <path d="M174 138v10" stroke="${P.gold}" stroke-width="5"/>
  <rect x="156" y="148" width="38" height="50" rx="7" fill="#1d4a55" stroke="${P.gold}" stroke-width="4"/>
  <path d="M175 160c7 9 8 14 0 26-8-12-7-17 0-26z" fill="${P.flame}"/>
  <circle cx="175" cy="178" r="5" fill="#fff3cf"/>
  <path d="M68 140h64" stroke="${P.gold}" stroke-width="6"/>
  <path d="M84 140v38M116 140v38" stroke="#5e3822" stroke-width="6"/>`, '0 0 200 200');
}

// ---- small icons (map nodes, intents, relics, resources) ----
const ICONS = {
  combat: `<path d="M18 82L72 28M82 82L28 28" stroke="#e8ddc4" stroke-width="9" stroke-linecap="round"/><path d="M64 18l18 18M36 18L18 36" stroke="${P.gold}" stroke-width="8" stroke-linecap="round"/>`,
  elite: `<path d="M50 8l12 26 28 4-20 20 5 28-25-13-25 13 5-28L10 38l28-4z" fill="${P.rust}"/><circle cx="50" cy="50" r="10" fill="${P.gold}"/>`,
  rest: `<path d="M24 84l52-20M76 84L24 64" stroke="#7a5230" stroke-width="9" stroke-linecap="round"/><path d="M50 12c4 15 19 21 19 37a19 19 0 1 1-38 0c0-8 4-13 8-18 2 5 4 8 7 9-1-11 1-21 4-28z" fill="${P.flame}"/>`,
  shop: `<path d="M14 38l8-22h56l8 22a14 14 0 0 1-28 0 14 14 0 0 1-28 0 14 14 0 0 1-16-8z" fill="${P.teal}"/><rect x="24" y="54" width="52" height="34" rx="4" fill="#96603a"/><rect x="42" y="64" width="16" height="24" fill="#5e3822"/>`,
  event: `<circle cx="50" cy="50" r="40" fill="none" stroke="${P.violet}" stroke-width="7"/><path d="M38 38a13 13 0 1 1 18 12c-5 2-6 6-6 11" fill="none" stroke="${P.cream}" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="76" r="6" fill="${P.cream}"/>`,
  treasure: `<rect x="12" y="40" width="76" height="46" rx="7" fill="#7a5230"/><path d="M12 46a38 24 0 0 1 76 0z" fill="#96603a"/><rect x="12" y="58" width="76" height="9" fill="${P.gold}"/><rect x="42" y="52" width="16" height="22" rx="3" fill="${P.gold}"/><circle cx="50" cy="62" r="4" fill="#5e440e"/>`,
  boss: `<path d="M16 78L10 30l26 18L50 16l14 32 26-18-6 48z" fill="${P.gold}"/><rect x="16" y="78" width="68" height="10" fill="#b98c2e"/><circle cx="50" cy="58" r="8" fill="${P.rust}"/>`,
  sword: `<path d="M22 78L70 30" stroke="${P.cream}" stroke-width="9" stroke-linecap="round"/><path d="M62 18l20 20-14 4-10-10z" fill="${P.gold}"/><path d="M16 66l18 18M26 86l-10 4 4-10z" stroke="#7a5230" stroke-width="8" stroke-linecap="round"/>`,
  shield: MOTIFS.shield,
  buff: `<path d="M50 88V34M28 54l22-24 22 24" fill="none" stroke="${P.green}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`,
  debuff: `<path d="M50 12v54M28 46l22 24 22-24" fill="none" stroke="${P.violet}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`,
  heart: MOTIFS.heart,
  coin: `<circle cx="50" cy="50" r="38" fill="${P.gold}"/><circle cx="50" cy="50" r="29" fill="none" stroke="#b98c2e" stroke-width="5"/><path d="M50 32c5 7 6 10 0 18-6-8-5-11 0-18z" fill="#8a6520"/>`,
  deck: `<rect x="24" y="14" width="46" height="66" rx="7" fill="#26586b" transform="rotate(-8 47 47)"/><rect x="36" y="12" width="46" height="66" rx="7" fill="#33748c" stroke="${P.gold}" stroke-width="3"/><path d="M59 30c6 8 7 12 0 20-7-8-6-12 0-20z" fill="${P.flame}"/>`,
  key: `<circle cx="34" cy="50" r="20" fill="none" stroke="${P.gold}" stroke-width="9"/><path d="M52 50h36M76 50v16M88 50v12" stroke="${P.gold}" stroke-width="9" stroke-linecap="round"/>`,
  jar: MOTIFS.jar, boot: `<path d="M34 10h30v44l26 14v18H34z" fill="#5e3822"/><rect x="28" y="82" width="68" height="10" fill="#3d2415"/>`,
  chart: `<rect x="12" y="16" width="76" height="68" rx="6" fill="${P.bone}"/><path d="M22 66c16-20 30-8 40-26M62 40l14 4-8 12" stroke="${P.teal}" stroke-width="6" fill="none"/><circle cx="26" cy="30" r="6" fill="${P.rust}"/>`,
  coal: `<path d="M28 78l-10-30 24-28 34 8 12 34-22 24z" fill="#2b2f36"/><path d="M42 44l18 14M66 34l-6 26" stroke="#565e6a" stroke-width="6"/>`,
  wick: `<path d="M50 14c7 10 8 16 0 26-8-10-7-16 0-26z" fill="${P.flame}"/><path d="M50 44v42" stroke="${P.cream}" stroke-width="8" stroke-linecap="round"/>`,
  feather: `<path d="M78 12C46 20 24 48 20 84l8 4C34 56 56 34 86 24z" fill="${P.cream}"/><path d="M24 88C38 58 58 36 82 20" stroke="#b9c4bd" stroke-width="5" fill="none"/>`,
  lens: MOTIFS.lens,
  glass: `<path d="M34 12h32M34 88h32M40 12c0 26 20 34 20 38s-20 12-20 38M60 12c0 26-20 34-20 38s20 12 20 38" fill="none" stroke="${P.mist}" stroke-width="6"/><path d="M42 74h16l-8-12z" fill="${P.gold}"/>`,
  anchor: `<circle cx="50" cy="18" r="10" fill="none" stroke="${P.mist}" stroke-width="7"/><path d="M50 28v56M26 44h48M18 62c4 18 16 28 32 28s28-10 32-28M18 62l-4-14M18 62l14-4M82 62l4-14M82 62l-14-4" stroke="${P.mist}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  energy: `<path d="M54 4L22 56h22L38 96l36-54H50z" fill="${P.flame}"/>`,
  burn: MOTIFS.flame,
  weak: `<path d="M28 18l44 64M72 18L28 82" stroke="${P.violet}" stroke-width="10" stroke-linecap="round"/>`,
  exposed: MOTIFS.eye,
  strength: `<path d="M30 86V50a14 14 0 0 1 28 0v-8a12 12 0 0 1 24 0v22a26 26 0 0 1-26 26H44A14 14 0 0 1 30 76z" fill="#d9a077"/>`,
};

export function iconSvg(name) { return wrap(ICONS[name] || ICONS.event); }
