// Card and relic catalogue for The Night-Lantern Keeper.
// Every name, effect and flavour line here is original to this game.
// Card fields: cost, type, rarity, motif (art key), and an `fx` list the
// combat engine interprets: dmg / block / burn / weak / exposed / strength /
// draw / energy / heal / aoe / hits / exhaust / retainBlock / regen.

export const CARDS = {
  // ---- starting deck ----
  jab:      { name: 'Lantern Jab', cost: 1, type: 'Attack', rarity: 'starter', motif: 'lantern',
              text: 'Deal 6 damage.', fx: [{ k: 'dmg', v: 6 }],
              up: { text: 'Deal 9 damage.', fx: [{ k: 'dmg', v: 9 }] } },
  guard:    { name: 'Oilskin Guard', cost: 1, type: 'Skill', rarity: 'starter', motif: 'shield',
              text: 'Gain 5 Block.', fx: [{ k: 'block', v: 5 }],
              up: { text: 'Gain 8 Block.', fx: [{ k: 'block', v: 8 }] } },
  kindle:   { name: 'Kindle', cost: 1, type: 'Skill', rarity: 'starter', motif: 'flame',
              text: 'Apply 3 Burn.', fx: [{ k: 'burn', v: 3 }],
              up: { text: 'Apply 5 Burn.', fx: [{ k: 'burn', v: 5 }] } },

  // ---- common ----
  sweep:    { name: 'Wick Sweep', cost: 1, type: 'Attack', rarity: 'common', motif: 'arc',
              text: 'Deal 4 damage to ALL enemies.', fx: [{ k: 'aoe', v: 4 }],
              up: { text: 'Deal 6 damage to ALL enemies.', fx: [{ k: 'aoe', v: 6 }] } },
  twinwick: { name: 'Twin Wicks', cost: 1, type: 'Attack', rarity: 'common', motif: 'twin',
              text: 'Deal 3 damage twice.', fx: [{ k: 'dmg', v: 3, hits: 2 }],
              up: { text: 'Deal 4 damage twice.', fx: [{ k: 'dmg', v: 4, hits: 2 }] } },
  sootveil: { name: 'Soot Veil', cost: 1, type: 'Skill', rarity: 'common', motif: 'veil',
              text: 'Gain 4 Block. Apply 1 Weak.', fx: [{ k: 'block', v: 4 }, { k: 'weak', v: 1 }],
              up: { text: 'Gain 6 Block. Apply 2 Weak.', fx: [{ k: 'block', v: 6 }, { k: 'weak', v: 2 }] } },
  trim:     { name: 'Trim the Wick', cost: 0, type: 'Skill', rarity: 'common', motif: 'shears',
              text: 'Draw 2 cards.', fx: [{ k: 'draw', v: 2 }],
              up: { text: 'Draw 3 cards.', fx: [{ k: 'draw', v: 3 }] } },
  bellrope: { name: 'Bell-Rope Haul', cost: 1, type: 'Attack', rarity: 'common', motif: 'bell',
              text: 'Deal 7 damage. Apply 1 Weak.', fx: [{ k: 'dmg', v: 7 }, { k: 'weak', v: 1 }],
              up: { text: 'Deal 10 damage. Apply 1 Weak.', fx: [{ k: 'dmg', v: 10 }, { k: 'weak', v: 1 }] } },
  tarpaulin:{ name: 'Tarpaulin Wrap', cost: 2, type: 'Skill', rarity: 'common', motif: 'wrap',
              text: 'Gain 11 Block.', fx: [{ k: 'block', v: 11 }],
              up: { text: 'Gain 15 Block.', fx: [{ k: 'block', v: 15 }] } },
  emberjar: { name: 'Ember Jar', cost: 1, type: 'Skill', rarity: 'common', motif: 'jar',
              text: 'Apply 2 Burn to ALL enemies.', fx: [{ k: 'burnAll', v: 2 }],
              up: { text: 'Apply 3 Burn to ALL enemies.', fx: [{ k: 'burnAll', v: 3 }] } },
  glare:    { name: 'Shutter Glare', cost: 1, type: 'Skill', rarity: 'common', motif: 'eye',
              text: 'Apply 2 Exposed.', fx: [{ k: 'exposed', v: 2 }],
              up: { text: 'Apply 3 Exposed.', fx: [{ k: 'exposed', v: 3 }] } },
  pocketoil:{ name: 'Pocket Oil', cost: 0, type: 'Skill', rarity: 'common', motif: 'flask',
              text: 'Gain 1 Energy. Exhaust.', fx: [{ k: 'energy', v: 1 }, { k: 'exhaust' }],
              up: { text: 'Gain 2 Energy. Exhaust.', fx: [{ k: 'energy', v: 2 }, { k: 'exhaust' }] } },
  gaffhook: { name: 'Gaff Hook', cost: 1, type: 'Attack', rarity: 'common', motif: 'hook',
              text: 'Deal 5 damage. Draw 1 card.', fx: [{ k: 'dmg', v: 5 }, { k: 'draw', v: 1 }],
              up: { text: 'Deal 7 damage. Draw 1 card.', fx: [{ k: 'dmg', v: 7 }, { k: 'draw', v: 1 }] } },
  sandbag:  { name: 'Sandbag Wall', cost: 1, type: 'Skill', rarity: 'common', motif: 'wall',
              text: 'Gain 7 Block. Exhaust.', fx: [{ k: 'block', v: 7 }, { k: 'exhaust' }],
              up: { text: 'Gain 10 Block. Exhaust.', fx: [{ k: 'block', v: 10 }, { k: 'exhaust' }] } },
  flare:    { name: 'Signal Flare', cost: 2, type: 'Attack', rarity: 'common', motif: 'flare',
              text: 'Deal 12 damage.', fx: [{ k: 'dmg', v: 12 }],
              up: { text: 'Deal 16 damage.', fx: [{ k: 'dmg', v: 16 }] } },

  // ---- uncommon ----
  furnace:  { name: 'Furnace Heart', cost: 1, type: 'Power', rarity: 'uncommon', motif: 'heart',
              text: 'Gain 2 Strength.', fx: [{ k: 'strength', v: 2 }],
              up: { text: 'Gain 3 Strength.', fx: [{ k: 'strength', v: 3 }] } },
  brightoil:{ name: 'Bright Oil', cost: 2, type: 'Power', rarity: 'uncommon', motif: 'drop',
              text: 'At the start of your turn, gain 1 Energy.', fx: [{ k: 'powerEnergy', v: 1 }],
              up: { text: 'Innate. At the start of your turn, gain 1 Energy.', fx: [{ k: 'powerEnergy', v: 1 }] } },
  mothswarm:{ name: 'Moth Swarm', cost: 1, type: 'Attack', rarity: 'uncommon', motif: 'moth',
              text: 'Deal 2 damage 3 times.', fx: [{ k: 'dmg', v: 2, hits: 3 }],
              up: { text: 'Deal 3 damage 3 times.', fx: [{ k: 'dmg', v: 3, hits: 3 }] } },
  backlash: { name: 'Backdraft', cost: 2, type: 'Attack', rarity: 'uncommon', motif: 'wave',
              text: 'Deal 9 damage to ALL. Apply 2 Burn to ALL.',
              fx: [{ k: 'aoe', v: 9 }, { k: 'burnAll', v: 2 }],
              up: { text: 'Deal 12 damage to ALL. Apply 3 Burn to ALL.',
                    fx: [{ k: 'aoe', v: 12 }, { k: 'burnAll', v: 3 }] } },
  catwalk:  { name: 'Catwalk Leap', cost: 1, type: 'Skill', rarity: 'uncommon', motif: 'leap',
              text: 'Gain 6 Block. Draw 1 card.', fx: [{ k: 'block', v: 6 }, { k: 'draw', v: 1 }],
              up: { text: 'Gain 8 Block. Draw 2 cards.', fx: [{ k: 'block', v: 8 }, { k: 'draw', v: 2 }] } },
  vigil:    { name: 'Long Vigil', cost: 2, type: 'Power', rarity: 'uncommon', motif: 'moon',
              text: 'Block is not removed at the start of your turn.', fx: [{ k: 'retainBlock' }],
              up: { text: 'Block is not removed. Gain 6 Block now.',
                    fx: [{ k: 'retainBlock' }, { k: 'block', v: 6 }] } },
  siphon:   { name: 'Siphon Wick', cost: 1, type: 'Attack', rarity: 'uncommon', motif: 'siphon',
              text: 'Deal 6 damage. Heal 3 HP.', fx: [{ k: 'dmg', v: 6 }, { k: 'heal', v: 3 }],
              up: { text: 'Deal 8 damage. Heal 4 HP.', fx: [{ k: 'dmg', v: 8 }, { k: 'heal', v: 4 }] } },
  pyre:     { name: 'Signal Pyre', cost: 2, type: 'Skill', rarity: 'uncommon', motif: 'pyre',
              text: 'Apply 6 Burn.', fx: [{ k: 'burn', v: 6 }],
              up: { text: 'Apply 9 Burn.', fx: [{ k: 'burn', v: 9 }] } },
  counter:  { name: 'Counterweight', cost: 1, type: 'Skill', rarity: 'uncommon', motif: 'weight',
              text: 'Gain Block equal to your missing HP (max 14).', fx: [{ k: 'blockMissing', v: 14 }],
              up: { text: 'Gain Block equal to your missing HP (max 20).', fx: [{ k: 'blockMissing', v: 20 }] } },
  secondwind:{ name: 'Second Wind', cost: 1, type: 'Skill', rarity: 'uncommon', motif: 'wind',
              text: 'Heal 5 HP. Exhaust.', fx: [{ k: 'heal', v: 5 }, { k: 'exhaust' }],
              up: { text: 'Heal 8 HP. Exhaust.', fx: [{ k: 'heal', v: 8 }, { k: 'exhaust' }] } },

  // ---- rare ----
  noonbell: { name: 'The Thirteenth Bell', cost: 3, type: 'Attack', rarity: 'rare', motif: 'greatbell',
              text: 'Deal 22 damage to ALL enemies.', fx: [{ k: 'aoe', v: 22 }],
              up: { text: 'Deal 30 damage to ALL enemies.', fx: [{ k: 'aoe', v: 30 }] } },
  everflame:{ name: 'Everflame', cost: 2, type: 'Power', rarity: 'rare', motif: 'everflame',
              text: 'At the start of your turn, apply 2 Burn to ALL enemies.',
              fx: [{ k: 'powerBurn', v: 2 }],
              up: { text: 'At the start of your turn, apply 3 Burn to ALL enemies.',
                    fx: [{ k: 'powerBurn', v: 3 }] } },
  dawnwatch:{ name: 'Dawn Watch', cost: 2, type: 'Power', rarity: 'rare', motif: 'sunrise',
              text: 'Regenerate 3 HP at the start of your turn.', fx: [{ k: 'regen', v: 3 }],
              up: { text: 'Regenerate 4 HP at the start of your turn.', fx: [{ k: 'regen', v: 4 }] } },
  lensarray:{ name: 'Lens Array', cost: 1, type: 'Skill', rarity: 'rare', motif: 'lens',
              text: 'Draw 3 cards. Gain 1 Energy. Exhaust.',
              fx: [{ k: 'draw', v: 3 }, { k: 'energy', v: 1 }, { k: 'exhaust' }],
              up: { text: 'Draw 4 cards. Gain 1 Energy. Exhaust.',
                    fx: [{ k: 'draw', v: 4 }, { k: 'energy', v: 1 }, { k: 'exhaust' }] } },
  immolate: { name: 'Immolate the Dark', cost: 2, type: 'Attack', rarity: 'rare', motif: 'immolate',
              text: 'Deal 14 damage. Apply 4 Burn.', fx: [{ k: 'dmg', v: 14 }, { k: 'burn', v: 4 }],
              up: { text: 'Deal 18 damage. Apply 6 Burn.', fx: [{ k: 'dmg', v: 18 }, { k: 'burn', v: 6 }] } },
  stormlamp:{ name: 'Storm Lantern', cost: 2, type: 'Skill', rarity: 'rare', motif: 'lantern',
              text: 'Gain 8 Block. Apply 2 Weak to ALL enemies.',
              fx: [{ k: 'block', v: 8 }, { k: 'weakAll', v: 2 }],
              up: { text: 'Gain 11 Block. Apply 2 Weak to ALL enemies.',
                    fx: [{ k: 'block', v: 11 }, { k: 'weakAll', v: 2 }] } },
};

export const STARTER_DECK = ['jab', 'jab', 'jab', 'jab', 'jab',
                             'guard', 'guard', 'guard', 'guard', 'kindle'];

export const REWARD_POOL = Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'starter');

export const RELICS = {
  brasskey:  { name: 'Brass Winding Key', icon: 'key',
               text: 'Start each combat with 1 extra Energy on turn 1.' },
  mothjar:   { name: 'Jar of Moths', icon: 'jar',
               text: 'At the start of combat, apply 2 Burn to ALL enemies.' },
  ironboot:  { name: 'Iron Boot', icon: 'boot',
               text: 'Start each combat with 8 Block.' },
  tidechart: { name: 'Tide Chart', icon: 'chart',
               text: 'Draw 1 extra card on turn 1 of each combat.' },
  coalheart: { name: 'Coal Heart', icon: 'coal',
               text: 'Heal 6 HP after every combat.' },
  silverwick:{ name: 'Silver Wick', icon: 'wick',
               text: 'Your Burn deals +1 damage.' },
  gullfeather:{ name: 'Gull Feather', icon: 'feather',
               text: 'Gain 25% more gold from combats.' },
  crackedlens:{ name: 'Cracked Lens', icon: 'lens',
               text: 'Start each combat with 1 Strength.' },
  stormglass:{ name: 'Storm Glass', icon: 'glass',
               text: 'Gain 10 Max HP. Heal 10 HP.' },
  anchorchain:{ name: 'Anchor Chain', icon: 'anchor',
               text: 'Whenever you gain Block, gain 1 more.' },
};

export function cardDef(inst) {
  const base = CARDS[inst.id];
  if (inst.up && base.up) return { ...base, ...base.up, name: base.name + '+' };
  return base;
}

export function needsTarget(inst) {
  return cardDef(inst).fx.some(f => ['dmg', 'burn', 'weak', 'exposed'].includes(f.k));
}
