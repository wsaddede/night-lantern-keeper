// Branching tower map: 12 floors of rooms ending in the boss chamber.
// Nodes carry grid coordinates; edges only ever climb one floor, so every
// route the player can pick is a real choice between risk and recovery.

export const FLOORS = 12;
export const COLS = 4;

const TYPE_WEIGHTS = [
  ['combat', 46], ['elite', 13], ['rest', 12],
  ['shop', 11], ['event', 12], ['treasure', 6],
];

export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function pickType(rng, floor) {
  if (floor === 0) return 'combat';
  if (floor === FLOORS - 2) return 'rest';       // a breather before the boss
  if (floor === 5) return rng() < 0.5 ? 'shop' : 'treasure';
  let roll = rng() * 100;
  for (const [type, w] of TYPE_WEIGHTS) {
    if ((roll -= w) < 0) return type;
  }
  return 'combat';
}

export function generateMap(rng) {
  const nodes = [];
  const byFloor = [];
  for (let f = 0; f < FLOORS; f++) {
    const row = [];
    const count = f === FLOORS - 1 ? 1 : 2 + Math.floor(rng() * 3); // 2..4
    const cols = new Set();
    while (cols.size < count) cols.add(Math.floor(rng() * COLS));
    for (const col of [...cols].sort((a, b) => a - b)) {
      const node = {
        id: `n${f}-${col}`, floor: f, col,
        type: f === FLOORS - 1 ? 'boss' : pickType(rng, f),
        next: [], visited: false,
      };
      row.push(node); nodes.push(node);
    }
    byFloor.push(row);
  }
  // Connect each node upward to the nearest one or two nodes above it.
  for (let f = 0; f < FLOORS - 1; f++) {
    for (const node of byFloor[f]) {
      const above = [...byFloor[f + 1]]
        .sort((a, b) => Math.abs(a.col - node.col) - Math.abs(b.col - node.col));
      node.next.push(above[0].id);
      if (above[1] && rng() < 0.55 && Math.abs(above[1].col - node.col) <= 2) {
        node.next.push(above[1].id);
      }
    }
    // Guarantee every node above is reachable from somewhere below.
    for (const up of byFloor[f + 1]) {
      if (!byFloor[f].some(n => n.next.includes(up.id))) {
        const below = [...byFloor[f]]
          .sort((a, b) => Math.abs(a.col - up.col) - Math.abs(b.col - up.col))[0];
        below.next.push(up.id);
      }
    }
  }
  return { nodes, byFloor };
}

export const NODE_LABEL = {
  combat: 'Fight', elite: 'Elite', rest: 'Rest', shop: 'Shop',
  event: 'Mystery', treasure: 'Treasure', boss: 'The Admiral',
};
