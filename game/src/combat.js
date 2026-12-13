// Pure combat arithmetic, kept apart from rendering so the rules read
// clearly: Weak cuts outgoing damage, Exposed raises incoming damage,
// Strength adds flat damage, Block soaks before HP.

export function outgoing(base, attacker) {
  let dmg = base + (attacker.strength || 0);
  if (attacker.weak > 0) dmg = Math.floor(dmg * 0.75);
  return Math.max(0, dmg);
}

export function incoming(base, defender) {
  let dmg = base;
  if (defender.exposed > 0) dmg = Math.floor(dmg * 1.5);
  return Math.max(0, dmg);
}

// Applies damage through Block. Returns { dealt, blocked } for feedback.
export function applyDamage(target, raw) {
  const blocked = Math.min(target.block || 0, raw);
  target.block = (target.block || 0) - blocked;
  const dealt = raw - blocked;
  target.hp = Math.max(0, target.hp - dealt);
  return { dealt, blocked };
}

export function shuffle(arr, rng) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function rollIntent(enemy, rng) {
  const moves = enemy.def.moves;
  // Avoid repeating a buff three turns running; it reads as a stall.
  let pool = moves;
  if (enemy.lastKind === 'buff') pool = moves.filter(m => m.kind !== 'buff');
  const total = pool.reduce((s, m) => s + m.w, 0);
  let roll = rng() * total;
  for (const m of pool) {
    if ((roll -= m.w) < 0) return { ...m };
  }
  return { ...pool[0] };
}

export function intentLabel(enemy) {
  const it = enemy.intent;
  if (!it) return '';
  if (it.kind === 'attack') {
    const per = outgoing(it.dmg, enemy);
    return it.hits > 1 ? `${per}×${it.hits}` : `${per}`;
  }
  if (it.kind === 'defend') return `${it.block}`;
  if (it.kind === 'buff') return `+${it.str} STR`;
  if (it.weak) return `Weak ${it.weak}`;
  if (it.exposed) return `Exposed ${it.exposed}`;
  return '';
}
