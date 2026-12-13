// The Night-Lantern Keeper — a roguelike deckbuilder.
// You are the keeper of a flooded clocktower. Climb twelve floors of
// branching rooms, build a deck of lantern-craft, and face the Drowned
// Admiral before the tide takes the light. Vanilla JS, no network.

import { CARDS, STARTER_DECK, REWARD_POOL, RELICS, cardDef, needsTarget } from './cards.js';
import { ENEMIES, ENCOUNTERS } from './enemies.js';
import { generateMap, makeRng, NODE_LABEL, FLOORS } from './map.js';
import { outgoing, incoming, applyDamage, shuffle, rollIntent, intentLabel } from './combat.js';
import { motifSvg, creatureSvg, keeperSvg, iconSvg } from './art.js';
import { sfx, setMuted, isMuted } from './audio.js';

const stage = document.getElementById('stage');
const params = new URLSearchParams(location.search);
const wait = ms => new Promise(r => setTimeout(r, ms));
let uid = 1;

const G = {
  screen: 'title', rng: makeRng(1), seed: 1,
  hp: 75, maxHp: 75, gold: 99,
  deck: [], relics: [], map: null, currentId: null,
  combat: null, reward: null, shop: null, event: null, treasure: null,
  overlay: null, log: [], stats: { kills: 0, cards: 0, floors: 0 },
};

const hasRelic = id => G.relics.includes(id);
const nodeById = id => G.map.nodes.find(n => n.id === id);
const pick = arr => arr[Math.floor(G.rng() * arr.length)];

function newRun(seed) {
  G.seed = seed; G.rng = makeRng(seed);
  G.hp = 75; G.maxHp = 75; G.gold = 99;
  G.deck = STARTER_DECK.map(id => ({ id, up: false, uid: uid++ }));
  G.relics = [];
  G.map = generateMap(G.rng);
  G.currentId = null; G.combat = null; G.overlay = null; G.log = [];
  G.stats = { kills: 0, cards: 0, floors: 0 };
}

function log(msg) { G.log.unshift(msg); G.log = G.log.slice(0, 5); }

/* ---------------- shared chrome ---------------- */

function backdrop() {
  return `<div class="gears"><div class="gear g1"></div><div class="gear g2"></div>
    <div class="gear g3"></div></div>
    <div class="windows"><div class="window w1"></div><div class="window w2"></div>
    <div class="window w3"></div></div>
    <div class="hanglamp" style="left:452px">${motifSvg('lantern')}</div>
    <div class="hanglamp" style="right:452px;animation-delay:-2.5s">${motifSvg('lantern')}</div>
    <div class="rain"></div><div class="water"></div>`;
}

function topbar() {
  const cur = G.currentId ? nodeById(G.currentId) : null;
  const floor = cur ? cur.floor + 1 : 0;
  return `<div class="topbar">
    <div class="res">${iconSvg('heart')}<span>${G.hp}<span class="sub">/${G.maxHp}</span></span>
      <div class="hpbar"><div style="width:${Math.max(0, G.hp / G.maxHp * 100)}%"></div></div></div>
    <div class="res">${iconSvg('coin')}<span>${G.gold}</span></div>
    <div class="relics">${G.relics.map(id =>
      `<div class="relic" title="${RELICS[id].name} — ${RELICS[id].text}">${iconSvg(RELICS[id].icon)}</div>`).join('')}</div>
    <span class="floorlabel">${floor ? `FLOOR ${floor} / ${FLOORS}` : 'THE FLOODED CLOCKTOWER'}</span>
    <div class="topbtn">
      <button class="pill" data-act="deck">Deck (${G.deck.length})</button>
      <button class="pill" data-act="mute">${isMuted() ? 'Sound: off' : 'Sound: on'}</button>
    </div></div>`;
}

function cardHtml(inst, opts = {}) {
  const d = cardDef(inst);
  const cls = ['card', `r-${d.rarity}`];
  if (opts.unplayable) cls.push('unplayable');
  if (opts.selected) cls.push('selected');
  if (opts.pick) cls.push('pick');
  if (opts.price != null) cls.push('price-tag');
  const style = opts.style ? ` style="${opts.style}"` : '';
  const data = opts.data ? ` ${opts.data}` : '';
  const price = opts.price != null ? ` data-price="${opts.price} gold"` : '';
  return `<div class="${cls.join(' ')}"${style}${data}${price}>
    <div class="cost">${d.cost}</div>
    <div class="cname">${d.name}</div>
    <div class="art">${motifSvg(d.motif)}</div>
    <div class="ctype">${d.type}</div>
    <div class="ctext">${d.text}</div></div>`;
}

function statusChips(s) {
  const chips = [];
  if (s.block > 0) chips.push(`<span class="status block">${iconSvg('shield')}${s.block} Block</span>`);
  if (s.burn > 0) chips.push(`<span class="status burn">${iconSvg('burn')}${s.burn} Burn</span>`);
  if (s.weak > 0) chips.push(`<span class="status weak">${iconSvg('weak')}${s.weak} Weak</span>`);
  if (s.exposed > 0) chips.push(`<span class="status exposed">${iconSvg('exposed')}${s.exposed} Exposed</span>`);
  if (s.strength) chips.push(`<span class="status strength">${iconSvg('strength')}${s.strength > 0 ? '+' : ''}${s.strength} Strength</span>`);
  return `<div class="statusrow">${chips.join('')}</div>`;
}

function deckOverlay() {
  if (!G.overlay) return '';
  if (G.overlay.kind === 'deck') {
    const sorted = [...G.deck].sort((a, b) => cardDef(a).name.localeCompare(cardDef(b).name));
    return `<div class="overlay" data-act="close-overlay"><div class="deckgrid">
      <h2>Your Deck — ${G.deck.length} cards</h2>
      <div class="deckcards">${sorted.map(c => cardHtml(c)).join('')}</div>
      <button class="ghostbtn" data-act="close-overlay">Close</button></div></div>`;
  }
  if (G.overlay.kind === 'upgrade' || G.overlay.kind === 'remove') {
    const up = G.overlay.kind === 'upgrade';
    const list = G.deck.filter(c => !up || !c.up);
    return `<div class="overlay"><div class="deckgrid">
      <h2>${up ? 'Choose a card to upgrade' : 'Choose a card to remove'}</h2>
      <div class="deckcards">${list.map(c =>
        cardHtml(c, { pick: true, data: `data-act="overlay-pick" data-uid="${c.uid}"` })).join('')}</div>
      <button class="ghostbtn" data-act="close-overlay">Cancel</button></div></div>`;
  }
  return '';
}

/* ---------------- title / end screens ---------------- */

function renderTitle() {
  stage.innerHTML = `${backdrop()}
  <div class="panel" style="width:820px">
    <div class="title-lantern">${motifSvg('lantern')}</div>
    <h1>THE NIGHT-LANTERN<br>KEEPER</h1>
    <p>The tide has drowned the clocktower, and something below is winding
       the great bell backwards. Climb <b>twelve floors</b> of branching rooms,
       build a deck of lantern-craft, gather relics — and relight the tower
       before the <b>Drowned Admiral</b> rings the thirteenth bell.</p>
    <p class="small">Every run is different: new map, new cards, new relics.
       Watch each enemy's intent, spend your 3 Energy wisely — every third
       card each turn kindles +1 Energy — and choose your route: elites
       guard the best loot, but the light is fragile.</p>
    <button class="bigbtn" data-act="begin">Begin the Climb</button>
    <div class="keys"><b>Click</b> play a card &nbsp; <b>1–5</b> select &nbsp;
      <b>E</b> end turn &nbsp; <b>D</b> view deck &nbsp; <b>Esc</b> cancel</div>
  </div>`;
}

function renderEnd(victory) {
  stage.innerHTML = `${backdrop()}${topbar()}
  <div class="panel">
    <div class="title-lantern">${motifSvg(victory ? 'sunrise' : 'moon')}</div>
    <h2>${victory ? 'DAWN OVER THE TOWER' : 'THE LIGHT GOES OUT'}</h2>
    <p>${victory
      ? 'The Admiral sinks with his backwards bell, and your lantern answers the sunrise. The tower keeps time again — forwards, this time.'
      : 'The water closes over the stairwell. Somewhere below, a bell tolls for the keeper who almost made it.'}</p>
    <p class="small">Floors climbed: ${G.stats.floors} &nbsp;·&nbsp; Enemies defeated: ${G.stats.kills}
       &nbsp;·&nbsp; Cards played: ${G.stats.cards} &nbsp;·&nbsp; Deck size: ${G.deck.length}
       &nbsp;·&nbsp; Relics: ${G.relics.length} &nbsp;·&nbsp; Gold: ${G.gold}</p>
    <button class="bigbtn" data-act="again">Climb Again</button>
  </div>${deckOverlay()}`;
}

/* ---------------- map ---------------- */

function reachableIds() {
  if (!G.currentId) return G.map.byFloor[0].map(n => n.id);
  const cur = nodeById(G.currentId);
  return cur.visited ? cur.next : [cur.id];
}

function renderMap() {
  const W = 900, H = 512, padX = 130, padY = 34;
  const x = n => padX + n.col * ((W - padX * 2) / 3);
  const y = n => H - padY - n.floor * ((H - padY * 2) / (FLOORS - 1));
  const reach = reachableIds();
  let edges = '';
  for (const n of G.map.nodes) for (const nid of n.next) {
    const m = nodeById(nid);
    const hot = reach.includes(nid) && (n.id === G.currentId || !G.currentId);
    edges += `<line x1="${x(n)}" y1="${y(n)}" x2="${x(m)}" y2="${y(m)}"
      stroke="${hot ? '#f2c14e' : 'rgba(159,198,201,.34)'}" stroke-width="${hot ? 3.5 : 2}"
      stroke-dasharray="${hot ? '' : '5 6'}"/>`;
  }
  let nodes = '';
  for (const n of G.map.nodes) {
    const r = n.type === 'boss' ? 25 : 17;
    const cls = ['node', n.type === 'boss' ? 'bossnode' : '',
      reach.includes(n.id) ? 'reachable' : '',
      n.visited ? 'visited' : '', n.id === G.currentId ? 'current' : ''].join(' ');
    nodes += `<g class="${cls}" ${reach.includes(n.id) ? `data-act="node" data-id="${n.id}"` : ''}>
      <title>${NODE_LABEL[n.type]} — floor ${n.floor + 1}</title>
      <circle class="face" cx="${x(n)}" cy="${y(n)}" r="${r}"/>
      <g transform="translate(${x(n) - r * 0.62},${y(n) - r * 0.62}) scale(${r * 1.24 / 100})">${iconSvg(n.type).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>
      ${n.type === 'boss' || reach.includes(n.id)
        ? `<text x="${x(n)}" y="${y(n) + r + 14}">${NODE_LABEL[n.type]}</text>` : ''}</g>`;
  }
  stage.innerHTML = `${backdrop()}${topbar()}
  <div class="mapwrap">
    <h2>CHOOSE YOUR ROUTE</h2>
    <div class="sub">The Admiral waits at the top. Elites guard relics; rests mend or sharpen.</div>
    <svg class="mapsvg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${edges}${nodes}</svg>
    <div class="maplegend">${['combat', 'elite', 'rest', 'shop', 'event', 'treasure', 'boss']
      .map(t => `<span>${iconSvg(t)}${NODE_LABEL[t]}</span>`).join('')}</div>
  </div>${deckOverlay()}`;
}

/* ---------------- combat setup ---------------- */

function startCombat(kind, forced) {
  const cur = nodeById(G.currentId);
  const floor = cur ? cur.floor : 0;
  let ids = forced;
  if (!ids) {
    const table = kind === 'boss' ? ENCOUNTERS.boss
      : kind === 'elite' ? ENCOUNTERS.elite
      : floor <= 2 ? ENCOUNTERS.early : floor <= 7 ? ENCOUNTERS.mid : ENCOUNTERS.late;
    ids = pick(table);
  }
  const scale = 1 + floor * 0.035;
  const enemies = ids.map(id => {
    const def = ENEMIES[id];
    const hp = Math.round((def.hp[0] + G.rng() * (def.hp[1] - def.hp[0])) * (def.boss ? 1 : scale));
    const e = { def, id, hp, maxHp: hp, block: 0, burn: 0, weak: 0, exposed: 0,
                strength: 0, intent: null, lastKind: null, uid: uid++ };
    e.intent = rollIntent(e, G.rng);
    return e;
  });
  const C = G.combat = {
    kind, enemies, turn: 0, energy: 3, maxEnergy: 3,
    hand: [], draw: shuffle(G.deck.map(c => ({ ...c })), G.rng),
    discard: [], exhaust: [], selected: -1, busy: false, cardsThisTurn: 0,
    player: { hp: G.hp, block: 0, burn: 0, weak: 0, exposed: 0, strength: 0 },
    powers: { energy: 0, burn: 0, retain: false, regen: 0 },
  };
  if (hasRelic('ironboot')) C.player.block += 8;
  if (hasRelic('crackedlens')) C.player.strength += 1;
  if (hasRelic('mothjar')) enemies.forEach(e => e.burn += 2);
  log(kind === 'boss' ? 'The Drowned Admiral rises from the stairwell!'
    : kind === 'elite' ? 'An elite guardian blocks the way!'
    : `${enemies.map(e => e.def.name).join(' and ')} ${enemies.length > 1 ? 'approach' : 'approaches'}!`);
  G.screen = 'combat';
  beginPlayerTurn(true);
}

function drawCards(n) {
  const C = G.combat;
  for (let i = 0; i < n; i++) {
    if (C.hand.length >= 10) return;
    if (!C.draw.length) {
      if (!C.discard.length) return;
      C.draw = shuffle(C.discard.splice(0), G.rng);
    }
    C.hand.push(C.draw.pop());
  }
  sfx.draw();
}

function beginPlayerTurn(first = false) {
  const C = G.combat;
  C.turn++;
  if (!C.powers.retain) C.player.block = 0;
  C.energy = C.maxEnergy + C.powers.energy
    + (first && hasRelic('brasskey') ? 1 : 0);
  if (C.powers.regen) healPlayer(C.powers.regen);
  if (C.powers.burn) C.enemies.forEach(e => { if (e.hp > 0) e.burn += C.powers.burn; });
  drawCards(5 + (first && hasRelic('tidechart') ? 1 : 0));
  C.selected = -1; C.busy = false; C.cardsThisTurn = 0;
  render();
  banner(C.turn === 1 ? (C.kind === 'boss' ? 'THE DROWNED ADMIRAL' : 'FIGHT!') : `TURN ${C.turn}`);
}

function healPlayer(n) {
  G.hp = Math.min(G.maxHp, G.hp + n);
  if (G.combat) G.combat.player.hp = G.hp;
}

function banner(text) {
  const el = document.createElement('div');
  el.className = 'turnbanner'; el.textContent = text;
  stage.appendChild(el);
  setTimeout(() => el.remove(), 1550);
}

function floatNum(x, y, text, color) {
  const el = document.createElement('div');
  el.className = 'floatnum'; el.textContent = text;
  el.style.left = `${x}px`; el.style.top = `${y}px`; el.style.color = color;
  stage.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

function sparks(x, y, color = '#ffb347') {
  for (let i = 0; i < 12; i++) {
    const el = document.createElement('div');
    el.className = 'spark';
    el.style.left = `${x}px`; el.style.top = `${y}px`; el.style.background = color;
    const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 80;
    el.style.setProperty('--dx', `${Math.cos(a) * d}px`);
    el.style.setProperty('--dy', `${Math.sin(a) * d - 30}px`);
    stage.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }
}

function enemyX(i, total) {
  if (total === 1) return 830;
  if (total === 2) return [640, 920][i];
  return [560, 790, 1020][i];
}

function damageEnemy(e, raw, label) {
  const C = G.combat;
  const idx = C.enemies.indexOf(e);
  const x = enemyX(idx, C.enemies.length) + 95;
  const { dealt, blocked } = applyDamage(e, incoming(raw, e));
  floatNum(x - 20, 250, dealt > 0 ? `-${dealt}` : 'Blocked', dealt > 0 ? '#ffd2a8' : '#bfe3f2');
  if (blocked && dealt) floatNum(x - 14, 292, `(${blocked} blocked)`, '#9fc6c9');
  sparks(x, 330, label === 'burn' ? '#ff8a3d' : '#ffb347');
  const el = stage.querySelector(`[data-enemy="${e.uid}"]`);
  if (el) { el.classList.add('flash', 'shake'); setTimeout(() => el.classList.remove('flash', 'shake'), 340); }
  if (e.hp <= 0 && !e.counted) { e.counted = true; G.stats.kills++; log(`${e.def.name} is extinguished.`); }
  // The Admiral's second wind: below half health he winds the bell faster.
  if (e.def.boss && e.hp > 0 && e.hp <= e.maxHp / 2 && !e.enraged) {
    e.enraged = true; e.strength += 2; e.block += 12;
    log('The Admiral roars — the bell swings backwards! +2 Strength, +12 Block.');
    banner('THE BELL SWINGS BACKWARDS');
    sfx.bell();
  }
  return dealt;
}

function damagePlayer(raw) {
  const C = G.combat;
  const { dealt, blocked } = applyDamage(C.player, incoming(raw, C.player));
  G.hp = C.player.hp;
  floatNum(190, 250, dealt > 0 ? `-${dealt}` : 'Blocked', dealt > 0 ? '#ff9a8a' : '#bfe3f2');
  if (blocked && dealt) floatNum(196, 292, `(${blocked} blocked)`, '#9fc6c9');
  sparks(215, 330, '#e0573f');
  const el = stage.querySelector('[data-player]');
  if (el && dealt) { el.classList.add('flash', 'shake'); setTimeout(() => el.classList.remove('flash', 'shake'), 340); }
  return dealt;
}

async function playCard(handIdx, targetUid) {
  const C = G.combat;
  if (!C || C.busy) return;
  const inst = C.hand[handIdx];
  if (!inst) return;
  const d = cardDef(inst);
  if (d.cost > C.energy) { log('Not enough Energy.'); render(); return; }
  const alive = C.enemies.filter(e => e.hp > 0);
  if (needsTarget(inst) && alive.length > 1 && targetUid == null) {
    C.selected = handIdx; sfx.click(); render(); return;
  }
  const target = alive.find(e => e.uid === targetUid) || alive[0];
  C.busy = true; C.selected = -1;
  C.energy -= d.cost;
  C.hand.splice(handIdx, 1);
  G.stats.cards++;
  sfx.play();
  const playerEl = stage.querySelector('[data-player]');
  if (playerEl) { playerEl.classList.add('lunge'); setTimeout(() => playerEl.classList.remove('lunge'), 200); }
  log(`You play ${d.name}.`);
  render();

  let exhausted = false;
  for (const f of d.fx) {
    switch (f.k) {
      case 'dmg':
        for (let h = 0; h < (f.hits || 1); h++) {
          if (target.hp > 0) { damageEnemy(target, outgoing(f.v, C.player)); sfx.hit(); renderSoft(); await wait(190); }
        } break;
      case 'aoe':
        for (const e of alive) if (e.hp > 0) damageEnemy(e, outgoing(f.v, C.player));
        sfx.hit(); renderSoft(); await wait(260); break;
      case 'block': {
        const gain = f.v + (hasRelic('anchorchain') ? 1 : 0);
        C.player.block += gain; sfx.block();
        floatNum(196, 300, `+${gain} Block`, '#bfe3f2'); renderSoft(); await wait(160); break; }
      case 'blockMissing': {
        const gain = Math.min(f.v, G.maxHp - G.hp) + (hasRelic('anchorchain') ? 1 : 0);
        C.player.block += gain; sfx.block();
        floatNum(196, 300, `+${gain} Block`, '#bfe3f2'); renderSoft(); await wait(160); break; }
      case 'burn': target.burn += f.v; sfx.burn(); log(`${target.def.name} catches fire (${target.burn} Burn).`); renderSoft(); await wait(150); break;
      case 'burnAll': alive.forEach(e => e.burn += f.v); sfx.burn(); renderSoft(); await wait(150); break;
      case 'weak': target.weak += f.v; log(`${target.def.name} is Weakened.`); renderSoft(); await wait(130); break;
      case 'weakAll': alive.forEach(e => e.weak += f.v); log('All enemies are Weakened.'); renderSoft(); await wait(150); break;
      case 'exposed': target.exposed += f.v; log(`${target.def.name} is Exposed.`); renderSoft(); await wait(130); break;
      case 'strength': C.player.strength += f.v; sfx.power(); floatNum(180, 300, `+${f.v} Strength`, '#cdeccb'); renderSoft(); await wait(160); break;
      case 'draw': drawCards(f.v); renderSoft(); await wait(150); break;
      case 'energy': C.energy += f.v; floatNum(70, 470, `+${f.v} Energy`, '#f2c14e'); renderSoft(); await wait(140); break;
      case 'heal': healPlayer(f.v); sfx.heal(); floatNum(205, 300, `+${f.v} HP`, '#a8e6a1'); renderSoft(); await wait(160); break;
      case 'powerEnergy': C.powers.energy += f.v; sfx.power(); log('Bright Oil: +1 Energy each turn.'); renderSoft(); await wait(160); break;
      case 'powerBurn': C.powers.burn += f.v; sfx.power(); log('Everflame kindled.'); renderSoft(); await wait(160); break;
      case 'retainBlock': C.powers.retain = true; sfx.power(); log('Long Vigil: Block persists.'); renderSoft(); await wait(160); break;
      case 'regen': C.powers.regen += f.v; sfx.power(); log('Dawn Watch: you regenerate.'); renderSoft(); await wait(160); break;
      case 'exhaust': exhausted = true; break;
    }
  }
  (exhausted || d.type === 'Power' ? C.exhaust : C.discard).push(inst);
  // Kindling: every third card played in a turn feeds the flame back.
  C.cardsThisTurn++;
  if (C.cardsThisTurn % 3 === 0 && C.enemies.some(e => e.hp > 0)) {
    C.energy += 1;
    floatNum(70, 470, 'Kindling +1 Energy', '#f2c14e');
    log('Kindling! The third card feeds the flame: +1 Energy.');
    sfx.power();
  }
  C.busy = false;
  if (C.enemies.every(e => e.hp <= 0)) return winCombat();
  render();
}

// Re-render combat but keep floating numbers/sparks already on stage.
function renderSoft() {
  const floats = [...stage.querySelectorAll('.floatnum,.spark,.turnbanner')];
  renderCombat();
  floats.forEach(el => stage.appendChild(el));
}

async function endTurn() {
  const C = G.combat;
  if (!C || C.busy) return;
  C.busy = true; C.selected = -1;
  C.discard.push(...C.hand.splice(0));
  render();
  await wait(320);

  for (const e of C.enemies) {
    if (e.hp <= 0) continue;
    // Burn ticks at the start of the enemy's turn, then decays by 1.
    if (e.burn > 0) {
      const tick = e.burn + (hasRelic('silverwick') ? 1 : 0);
      e.burn = Math.max(0, e.burn - 1);
      damageEnemy(e, tick, 'burn'); sfx.burn();
      log(`${e.def.name} burns for ${tick}.`);
      renderSoft(); await wait(420);
      if (e.hp <= 0) continue;
    }
    e.block = 0;
    const it = e.intent;
    e.lastKind = it.kind;
    const el = stage.querySelector(`[data-enemy="${e.uid}"]`);
    if (it.kind === 'attack') {
      if (el) { el.style.transform = 'translateX(-42px)'; setTimeout(() => el.style.transform = '', 210); }
      await wait(210);
      for (let h = 0; h < (it.hits || 1); h++) {
        const dealt = damagePlayer(outgoing(it.dmg, e));
        if (dealt) sfx.hurt(); else sfx.block();
        renderSoft(); await wait(300);
        if (G.hp <= 0) return loseRun();
      }
      log(`${e.def.name} attacks.`);
    } else if (it.kind === 'defend') {
      e.block += it.block; sfx.block();
      log(`${e.def.name} braces behind ${it.block} Block.`);
      renderSoft(); await wait(360);
    } else if (it.kind === 'buff') {
      e.strength += it.str; sfx.power();
      log(`${e.def.name} grows stronger (+${it.str} Strength).`);
      renderSoft(); await wait(360);
    } else {
      if (it.weak) { C.player.weak += it.weak; log(`You are Weakened (${C.player.weak}).`); }
      if (it.exposed) { C.player.exposed += it.exposed; log(`You are Exposed (${C.player.exposed}).`); }
      sfx.burn(); renderSoft(); await wait(360);
    }
    if (e.weak > 0) e.weak--;
    if (e.exposed > 0) e.exposed--;
    e.intent = rollIntent(e, G.rng);
  }
  if (C.enemies.every(e => e.hp <= 0)) return winCombat();
  if (C.player.weak > 0) C.player.weak--;
  if (C.player.exposed > 0) C.player.exposed--;
  beginPlayerTurn();
}

function gainRelic(id) {
  if (!id || hasRelic(id)) return;
  G.relics.push(id);
  if (id === 'stormglass') { G.maxHp += 10; healPlayer(10); }
  log(`Relic gained: ${RELICS[id].name}.`);
}

function randomRelic() {
  const pool = Object.keys(RELICS).filter(id => !hasRelic(id));
  return pool.length ? pick(pool) : null;
}

function randomCardChoices(n = 3) {
  const out = [];
  while (out.length < n) {
    const roll = G.rng();
    const rarity = roll < 0.62 ? 'common' : roll < 0.9 ? 'uncommon' : 'rare';
    const pool = REWARD_POOL.filter(id => CARDS[id].rarity === rarity && !out.includes(id));
    if (pool.length) out.push(pick(pool));
  }
  return out.map(id => ({ id, up: false, uid: uid++ }));
}

function winCombat() {
  const C = G.combat;
  const kind = C.kind;
  if (hasRelic('coalheart')) healPlayer(6);
  nodeById(G.currentId).visited = true;
  G.stats.floors = Math.max(G.stats.floors, nodeById(G.currentId).floor + 1);
  G.combat = null;
  if (kind === 'boss') { sfx.win(); sfx.bell(); G.screen = 'victory'; render(); return; }
  let gold = kind === 'elite' ? 42 + Math.floor(G.rng() * 22) : 16 + Math.floor(G.rng() * 16);
  if (hasRelic('gullfeather')) gold = Math.round(gold * 1.25);
  G.gold += gold;
  const relic = kind === 'elite' ? randomRelic() : null;
  if (relic) gainRelic(relic);
  G.reward = { gold, relic, choices: randomCardChoices(3), kind };
  sfx.coin();
  G.screen = 'reward';
  render();
}

function loseRun() {
  G.hp = 0; G.combat = null; G.screen = 'death';
  sfx.death(); render();
}

/* ---------------- combat rendering ---------------- */

function intentHtml(e) {
  const it = e.intent;
  const icon = it.kind === 'attack' ? 'sword' : it.kind === 'defend' ? 'shield' : it.kind;
  const title = it.kind === 'attack' ? `Intends to attack for ${intentLabel(e)}`
    : it.kind === 'defend' ? `Intends to gain ${it.block} Block`
    : it.kind === 'buff' ? `Intends to gain ${it.str} Strength`
    : `Intends to debuff you: ${intentLabel(e)}`;
  return `<div class="intent ${it.kind}" title="${title}">${iconSvg(icon)}<span>${intentLabel(e)}</span></div>`;
}

function renderCombat() {
  const C = G.combat;
  const alive = C.enemies.filter(e => e.hp > 0);
  const targeting = C.selected >= 0;
  const enemies = C.enemies.map((e, i) => {
    const size = Math.round(190 * e.def.scale);
    return `<div class="fighter enemy ${e.hp <= 0 ? 'dead' : ''} ${targeting && e.hp > 0 ? 'targetable' : ''}"
      data-enemy="${e.uid}" data-act="enemy" data-uid="${e.uid}"
      style="left:${enemyX(i, C.enemies.length)}px;${e.def.boss ? 'bottom:246px;' : ''}">
      ${e.hp > 0 ? intentHtml(e) : ''}
      <div class="sprite" style="width:${size}px;height:${size}px">${creatureSvg(e.def.art)}</div>
      <div><span class="nameplate">${e.def.name}</span></div>
      <div class="ehp"><div style="width:${Math.max(0, e.hp / e.maxHp * 100)}%"></div>
        <span>${Math.max(0, e.hp)} / ${e.maxHp}</span></div>
      ${e.hp > 0 ? statusChips(e) : '<div class="statusrow"></div>'}</div>`;
  }).join('');

  const hand = C.hand.map((inst, i) => {
    const d = cardDef(inst);
    const n = C.hand.length;
    const rot = (i - (n - 1) / 2) * 4.5;
    const lift = Math.abs(i - (n - 1) / 2) * 7;
    return cardHtml(inst, {
      unplayable: d.cost > C.energy,
      selected: C.selected === i,
      style: `transform: rotate(${rot}deg) translateY(${lift}px); z-index:${i + 1}`,
      data: `data-act="card" data-idx="${i}" title="Press ${i + 1}"`,
    });
  }).join('');

  stage.innerHTML = `${backdrop()}${topbar()}
  <div class="arena">
    <div class="log">${G.log.map(m => `<div>${m}</div>`).join('')}</div>
    <div class="fighter" data-player style="left:105px">
      <div class="sprite">${keeperSvg()}</div>
      <div><span class="nameplate">The Keeper</span></div>
      <div class="ehp"><div style="width:${Math.max(0, G.hp / G.maxHp * 100)}%"></div>
        <span>${G.hp} / ${G.maxHp}</span></div>
      ${statusChips(C.player)}
    </div>
    ${enemies}
    ${targeting ? `<div class="hint">Choose a target for ${cardDef(C.hand[C.selected]).name} — Esc to cancel</div>` : ''}
    <div class="handwrap">
      <div class="energy" title="Energy: spend it to play cards"><b>${C.energy}/${C.maxEnergy + C.powers.energy}</b><small>ENERGY</small></div>
      <div class="pile draw"><div class="stack">${iconSvg('deck')}</div>Draw ${C.draw.length}</div>
      <div class="hand">${hand}</div>
      <div class="pile discard"><div class="stack">${iconSvg('deck')}</div>Discard ${C.discard.length}</div>
      <button class="endturn" data-act="endturn" ${C.busy ? 'disabled' : ''}>End Turn</button>
    </div>
  </div>${deckOverlay()}`;
}

/* ---------------- reward / shop / rest / event / treasure ---------------- */

function renderReward() {
  const R = G.reward;
  stage.innerHTML = `${backdrop()}${topbar()}
  <div class="panel" style="width:940px">
    <h2>${R.kind === 'elite' ? 'ELITE VANQUISHED' : 'VICTORY'}</h2>
    <div class="goldline">${iconSvg('coin')} +${R.gold} gold</div>
    ${R.relic ? `<div class="relicline"><div class="relic">${iconSvg(RELICS[R.relic].icon)}</div>
      <span><b>${RELICS[R.relic].name}</b> — ${RELICS[R.relic].text}</span></div>` : ''}
    <p>Choose a card to add to your deck:</p>
    <div class="rewardcards">${R.choices.map((c, i) =>
      cardHtml(c, { pick: true, data: `data-act="reward-card" data-idx="${i}"` })).join('')}</div>
    <button class="ghostbtn" data-act="reward-skip">Skip — keep the deck lean</button>
  </div>${deckOverlay()}`;
}

function openShop() {
  G.shop = {
    cards: randomCardChoices(3).map(c => ({ ...c, price: 42 + Math.floor(G.rng() * 46) + (CARDS[c.id].rarity === 'rare' ? 55 : 0), sold: false })),
    relic: randomRelic(), relicPrice: 145, removed: false,
  };
  G.screen = 'shop';
}

function renderShop() {
  const S = G.shop;
  stage.innerHTML = `${backdrop()}${topbar()}
  <div class="panel" style="width:980px">
    <h2>THE FLOODED EXCHANGE</h2>
    <p class="small">A heron in a waistcoat runs the till. Everything is damp; everything works.</p>
    <div class="shoprow">${S.cards.map((c, i) => c.sold
      ? `<div class="card unplayable"><div class="cname">SOLD</div></div>`
      : cardHtml(c, { pick: true, price: c.price, data: `data-act="shop-card" data-idx="${i}"` })).join('')}
    </div>
    <div class="choice-row" style="margin-top:26px">
      <div class="choice" data-act="shop-relic">
        <div class="ic">${S.relic ? iconSvg(RELICS[S.relic].icon) : iconSvg('treasure')}</div>
        <h3>${S.relic ? RELICS[S.relic].name : 'Relic shelf empty'}</h3>
        <p>${S.relic ? `${RELICS[S.relic].text}<br><b>${S.relicPrice} gold</b>` : 'You own them all.'}</p></div>
      <div class="choice" data-act="shop-remove">
        <div class="ic">${iconSvg('deck')}</div>
        <h3>Card Removal</h3>
        <p>${S.removed ? 'Already used this visit.' : 'Remove one card from your deck.<br><b>75 gold</b>'}</p></div>
    </div>
    <button class="bigbtn" data-act="leave">Leave the Shop</button>
  </div>${deckOverlay()}`;
}

function renderRest() {
  const heal = Math.round(G.maxHp * 0.3);
  stage.innerHTML = `${backdrop()}${topbar()}
  <div class="panel" style="width:860px">
    <div class="title-lantern" style="width:96px;height:96px">${iconSvg('rest')}</div>
    <h2>A DRY LANDING</h2>
    <p>For once, the water stops at the stair below. The lantern burns steady.</p>
    <div class="choice-row">
      <div class="choice" data-act="rest-heal"><div class="ic">${iconSvg('heart')}</div>
        <h3>Rest</h3><p>Heal ${heal} HP (30% of max).</p></div>
      <div class="choice" data-act="rest-upgrade"><div class="ic">${iconSvg('buff')}</div>
        <h3>Refine</h3><p>Upgrade a card in your deck — permanently stronger.</p></div>
    </div>
  </div>${deckOverlay()}`;
}

const EVENTS = [
  { title: 'THE SUBMERGED ORGAN', icon: 'bell',
    text: 'Pipes rise from black water. One key still sounds, deep and clean, when the tide breathes through it.',
    choices: [
      { label: 'Play the drowned chord', desc: 'Lose 6 HP. Gain a random relic.',
        run: () => { G.hp = Math.max(1, G.hp - 6); gainRelic(randomRelic()); return 'The chord shakes something loose in the pipes — and in your ribs.'; } },
      { label: 'Siphon the organ oil', desc: 'Gain 60 gold.',
        run: () => { G.gold += 60; sfx.coin(); return 'Fine lamp oil, bottled and sold by weight.'; } },
      { label: 'Leave it sleeping', desc: 'Heal 8 HP.',
        run: () => { healPlayer(8); sfx.heal(); return 'You rest to the sound of slow water.'; } },
    ] },
  { title: 'A LETTER IN A BOTTLE', icon: 'chart',
    text: '“Keeper — if you read this, the bell already rang thirteen. Burn this page and climb faster. — the last keeper”',
    choices: [
      { label: 'Burn the page', desc: 'Upgrade a random card.',
        run: () => { const pool = G.deck.filter(c => !c.up);
          if (pool.length) { const c = pick(pool); c.up = true; return `${cardDef(c).name} burns brighter now.`; }
          return 'Nothing left to refine.'; } },
      { label: 'Keep it as a warning', desc: 'Gain 40 gold and heal 5 HP.',
        run: () => { G.gold += 40; healPlayer(5); return 'Practical, as ever.'; } },
    ] },
  { title: 'THE MOTH GARDEN', icon: 'moth',
    text: 'Thousands of pale moths orbit a dead lamp, still faithful. They would follow a living flame.',
    choices: [
      { label: 'Lead them upward', desc: 'Add Moth Swarm+ to your deck.',
        run: () => { G.deck.push({ id: 'mothswarm', up: true, uid: uid++ }); return 'A soft grey escort joins your climb.'; } },
      { label: 'Scatter them gently', desc: 'Heal 12 HP.',
        run: () => { healPlayer(12); sfx.heal(); return 'They settle like snow. You breathe.'; } },
    ] },
];

function renderEvent() {
  const E = G.event;
  stage.innerHTML = `${backdrop()}${topbar()}
  <div class="panel" style="width:900px">
    <div class="title-lantern" style="width:96px;height:96px">${iconSvg(E.icon)}</div>
    <h2>${E.title}</h2><p>${E.text}</p>
    ${E.result ? `<p><b>${E.result}</b></p><button class="bigbtn" data-act="leave">Climb On</button>`
      : `<div class="choice-row">${E.choices.map((c, i) =>
          `<div class="choice" data-act="event-choice" data-idx="${i}">
             <h3>${c.label}</h3><p>${c.desc}</p></div>`).join('')}</div>`}
  </div>${deckOverlay()}`;
}

function renderTreasure() {
  const T = G.treasure;
  stage.innerHTML = `${backdrop()}${topbar()}
  <div class="panel" style="width:760px">
    <div class="title-lantern" style="width:110px;height:110px">${iconSvg('treasure')}</div>
    <h2>A WATERPROOF CACHE</h2>
    <div class="goldline">${iconSvg('coin')} +${T.gold} gold</div>
    ${T.relic ? `<div class="relicline"><div class="relic">${iconSvg(RELICS[T.relic].icon)}</div>
      <span><b>${RELICS[T.relic].name}</b> — ${RELICS[T.relic].text}</span></div>` : ''}
    <p class="small">Wrapped in oilcloth, labelled in a careful hand: “for whoever climbs next.”</p>
    <button class="bigbtn" data-act="leave">Take It and Climb</button>
  </div>${deckOverlay()}`;
}

/* ---------------- node resolution ---------------- */

function enterNode(id) {
  G.currentId = id;
  const node = nodeById(id);
  sfx.click();
  if (node.type === 'combat' || node.type === 'elite' || node.type === 'boss') {
    startCombat(node.type); return;
  }
  node.visited = true;
  G.stats.floors = Math.max(G.stats.floors, node.floor + 1);
  if (node.type === 'shop') openShop();
  else if (node.type === 'rest') G.screen = 'rest';
  else if (node.type === 'event') { G.event = { ...pick(EVENTS), result: null }; G.screen = 'event'; }
  else if (node.type === 'treasure') {
    const gold = 55 + Math.floor(G.rng() * 45);
    const relic = randomRelic();
    G.gold += gold; if (relic) gainRelic(relic);
    G.treasure = { gold, relic }; sfx.coin(); G.screen = 'treasure';
  }
  render();
}

function toMap() { G.screen = 'map'; G.reward = null; render(); }

/* ---------------- input ---------------- */

stage.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  if (act === 'begin' || act === 'again') {
    newRun(Math.floor(Math.random() * 1e9));
    sfx.bell(); G.screen = 'map'; render();
  }
  else if (act === 'node') enterNode(el.dataset.id);
  else if (act === 'card') {
    const idx = Number(el.dataset.idx);
    if (G.combat && G.combat.selected === idx) { G.combat.selected = -1; render(); }
    else playCard(idx);
  }
  else if (act === 'enemy') {
    if (G.combat && G.combat.selected >= 0) playCard(G.combat.selected, Number(el.dataset.uid));
  }
  else if (act === 'endturn') endTurn();
  else if (act === 'deck') { G.overlay = { kind: 'deck' }; sfx.click(); render(); }
  else if (act === 'mute') { setMuted(!isMuted()); render(); }
  else if (act === 'close-overlay') {
    if (ev.target.closest('.deckgrid') && !ev.target.closest('button')) return;
    G.overlay = null; render();
  }
  else if (act === 'overlay-pick') {
    const card = G.deck.find(c => c.uid === Number(el.dataset.uid));
    if (G.overlay.kind === 'upgrade' && card) {
      card.up = true; sfx.power(); G.overlay = null; toMap();
    } else if (G.overlay.kind === 'remove' && card) {
      G.deck = G.deck.filter(c => c !== card);
      G.gold -= 75; G.shop.removed = true; sfx.coin(); G.overlay = null; render();
    }
  }
  else if (act === 'reward-card') {
    const c = G.reward.choices[Number(el.dataset.idx)];
    G.deck.push(c); sfx.power(); log(`${cardDef(c).name} added to your deck.`); toMap();
  }
  else if (act === 'reward-skip') toMap();
  else if (act === 'leave') toMap();
  else if (act === 'shop-card') {
    const c = G.shop.cards[Number(el.dataset.idx)];
    if (!c.sold && G.gold >= c.price) {
      G.gold -= c.price; c.sold = true;
      G.deck.push({ id: c.id, up: c.up, uid: uid++ }); sfx.coin(); render();
    } else { log('Not enough gold.'); }
  }
  else if (act === 'shop-relic') {
    if (G.shop.relic && G.gold >= G.shop.relicPrice) {
      G.gold -= G.shop.relicPrice; gainRelic(G.shop.relic);
      G.shop.relic = null; sfx.coin(); render();
    }
  }
  else if (act === 'shop-remove') {
    if (!G.shop.removed && G.gold >= 75) { G.overlay = { kind: 'remove' }; render(); }
  }
  else if (act === 'rest-heal') { healPlayer(Math.round(G.maxHp * 0.3)); sfx.heal(); toMap(); }
  else if (act === 'rest-upgrade') { G.overlay = { kind: 'upgrade' }; render(); }
  else if (act === 'event-choice') {
    G.event.result = G.event.choices[Number(el.dataset.idx)].run();
    render();
  }
});

document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') {
    if (G.overlay) { G.overlay = null; render(); }
    else if (G.combat && G.combat.selected >= 0) { G.combat.selected = -1; render(); }
  } else if (ev.key === 'd' || ev.key === 'D') {
    if (G.screen !== 'title') { G.overlay = G.overlay ? null : { kind: 'deck' }; render(); }
  } else if ((ev.key === 'e' || ev.key === 'E' || ev.key === ' ') && G.screen === 'combat') {
    ev.preventDefault(); endTurn();
  } else if (/^[1-9]$/.test(ev.key) && G.screen === 'combat' && G.combat) {
    playCard(Number(ev.key) - 1);
  } else if (ev.key === 'Enter' && G.screen === 'title') {
    newRun(Math.floor(Math.random() * 1e9)); G.screen = 'map'; render();
  }
});

function fit() {
  const s = Math.min(innerWidth / 1280, innerHeight / 720);
  stage.style.transform = `translate(-50%,-50%) scale(${s})`;
}
addEventListener('resize', fit);

/* ---------------- screenshot staging ----------------
   ?shot=combat|map|reward|boss drops straight into a rich mid-run scene
   with a fixed seed, so screenshots show the real game at its best. */

function stageShot(kind) {
  newRun(20261213);
  G.hp = 58; G.gold = 143;
  G.deck = ['jab', 'jab', 'guard', 'guard', 'kindle', 'sweep', 'twinwick',
            'sootveil', 'trim', 'bellrope', 'emberjar', 'furnace', 'flare', 'catwalk']
    .map((id, i) => ({ id, up: i === 5 || i === 10, uid: uid++ }));
  G.relics = ['brasskey', 'mothjar', 'tidechart', 'silverwick'];
  // Walk a plausible route up the map so progress reads clearly.
  let node = G.map.byFloor[0][0];
  const targetFloor = kind === 'boss' ? FLOORS - 1 : 5;
  while (node.floor < targetFloor) {
    node.visited = true;
    node = nodeById(node.next[0]);
  }
  G.currentId = node.id;
  G.stats = { kills: 9, cards: 47, floors: node.floor + 1 };

  if (kind === 'map') {
    node.visited = true; G.screen = 'map'; render(); return;
  }
  if (kind === 'reward') {
    G.reward = { gold: 57, relic: 'coalheart', kind: 'elite',
                 choices: [{ id: 'backlash', up: false, uid: uid++ },
                           { id: 'everflame', up: false, uid: uid++ },
                           { id: 'siphon', up: false, uid: uid++ }] };
    gainRelic('coalheart');
    G.screen = 'reward'; render(); return;
  }
  if (kind === 'boss') {
    G.hp = 64; G.gold = 88;
    G.relics = ['brasskey', 'mothjar', 'ironboot', 'coalheart', 'crackedlens'];
    startCombat('boss', ['admiral']);
    const C = G.combat, boss = C.enemies[0];
    boss.hp = 72; boss.burn = 4; boss.weak = 1; boss.strength = 2; boss.enraged = true;
    boss.intent = { kind: 'attack', dmg: 14, w: 1 };
    C.player.block = 11; C.player.strength = 2; C.turn = 4; C.energy = 3;
    C.hand = ['immolate', 'tarpaulin', 'mothswarm', 'glare', 'trim']
      .map((id, i) => ({ id, up: i === 0, uid: uid++ }));
    C.draw = C.draw.slice(0, 6); C.discard = G.deck.slice(0, 5).map(c => ({ ...c }));
    log('The Admiral raises his cutlass. The bell begins to swing.');
    log('You play Furnace Heart.');
    render(); return;
  }
  // combat (default)
  node.type = 'combat';
  startCombat('combat', ['crab', 'gull']);
  const C = G.combat;
  C.enemies[0].hp = 19; C.enemies[0].burn = 3; C.enemies[0].block = 6;
  C.enemies[0].intent = { kind: 'attack', dmg: 10, w: 1 };
  C.enemies[1].hp = 13; C.enemies[1].weak = 1;
  C.enemies[1].intent = { kind: 'attack', dmg: 4, hits: 2, w: 1 };
  C.player.block = 9; C.player.strength = 1; C.turn = 3; C.energy = 3;
  C.hand = ['flare', 'emberjar', 'guard', 'twinwick', 'kindle']
    .map((id, i) => ({ id, up: i === 0, uid: uid++ }));
  C.draw = C.draw.slice(0, 7); C.discard = G.deck.slice(0, 4).map(c => ({ ...c }));
  log('Lantern Crab braces behind 6 Block.');
  log('You play Soot Veil.');
  render();
}

function render() {
  if (G.screen === 'title') renderTitle();
  else if (G.screen === 'map') renderMap();
  else if (G.screen === 'combat') renderCombat();
  else if (G.screen === 'reward') renderReward();
  else if (G.screen === 'shop') renderShop();
  else if (G.screen === 'rest') renderRest();
  else if (G.screen === 'event') renderEvent();
  else if (G.screen === 'treasure') renderTreasure();
  else if (G.screen === 'victory') renderEnd(true);
  else if (G.screen === 'death') renderEnd(false);
}

fit();
const shot = params.get('shot');
if (shot) stageShot(shot);
else if (params.get('seed')) { newRun(Number(params.get('seed'))); G.screen = 'map'; render(); }
else render();
