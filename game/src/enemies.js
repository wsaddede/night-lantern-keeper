// Enemy catalogue. Intents are declared one turn ahead and shown to the
// player: attack (with damage), defend, buff, or debuff. `moves` is a
// weighted pattern the combat engine rolls from each turn.

export const ENEMIES = {
  gull:      { name: 'Gutter Gull', hp: [16, 20], art: 'gull', scale: 0.92,
               moves: [{ kind: 'attack', dmg: 6, w: 3 }, { kind: 'attack', dmg: 4, hits: 2, w: 2 },
                       { kind: 'debuff', weak: 1, w: 1 }] },
  rat:       { name: 'Bilge Rat', hp: [12, 15], art: 'rat', scale: 0.8,
               moves: [{ kind: 'attack', dmg: 5, w: 3 }, { kind: 'attack', dmg: 8, w: 1 }] },
  crab:      { name: 'Lantern Crab', hp: [24, 30], art: 'crab', scale: 1.0,
               moves: [{ kind: 'attack', dmg: 7, w: 2 }, { kind: 'defend', block: 9, w: 2 },
                       { kind: 'attack', dmg: 10, w: 1 }] },
  eel:       { name: 'Copper Eel', hp: [20, 25], art: 'eel', scale: 0.95,
               moves: [{ kind: 'attack', dmg: 4, hits: 3, w: 2 }, { kind: 'buff', str: 2, w: 1 },
                       { kind: 'attack', dmg: 9, w: 2 }] },
  wisp:      { name: 'Drowned Wisp', hp: [18, 22], art: 'wisp', scale: 0.9,
               moves: [{ kind: 'attack', dmg: 8, w: 2 }, { kind: 'debuff', weak: 2, w: 1 },
                       { kind: 'attack', dmg: 5, w: 1 }] },
  keeper:    { name: 'Hollow Keeper', hp: [34, 42], art: 'keeper', scale: 1.08,
               moves: [{ kind: 'attack', dmg: 11, w: 2 }, { kind: 'defend', block: 12, w: 1 },
                       { kind: 'attack', dmg: 7, hits: 2, w: 1 }] },
  bellbat:   { name: 'Bell Bat', hp: [15, 19], art: 'bat', scale: 0.85,
               moves: [{ kind: 'attack', dmg: 6, w: 2 }, { kind: 'debuff', exposed: 1, w: 1 },
                       { kind: 'attack', dmg: 3, hits: 2, w: 2 }] },
  barnacle:  { name: 'Barnacle Knight', hp: [40, 48], art: 'knight', scale: 1.12, elite: true,
               moves: [{ kind: 'attack', dmg: 13, w: 2 }, { kind: 'defend', block: 16, w: 1 },
                       { kind: 'buff', str: 3, w: 1 }] },
  tidewitch: { name: 'Tide Witch', hp: [52, 60], art: 'witch', scale: 1.15, elite: true,
               moves: [{ kind: 'attack', dmg: 10, hits: 2, w: 2 }, { kind: 'debuff', weak: 2, w: 1 },
                       { kind: 'attack', dmg: 16, w: 1 }, { kind: 'defend', block: 14, w: 1 }] },
  admiral:   { name: 'The Drowned Admiral', hp: [124, 124], art: 'admiral', scale: 1.38, boss: true,
               moves: [{ kind: 'attack', dmg: 14, w: 2 }, { kind: 'attack', dmg: 7, hits: 3, w: 2 },
                       { kind: 'buff', str: 3, w: 1 }, { kind: 'defend', block: 20, w: 1 },
                       { kind: 'debuff', weak: 2, w: 1 }] },
};

export const ENCOUNTERS = {
  early: [['gull'], ['rat', 'rat'], ['gull', 'rat'], ['crab'], ['bellbat', 'rat']],
  mid:   [['crab', 'gull'], ['eel', 'wisp'], ['keeper'], ['bellbat', 'bellbat', 'rat'],
          ['eel', 'crab'], ['wisp', 'wisp']],
  late:  [['keeper', 'gull'], ['eel', 'eel'], ['keeper', 'wisp'], ['crab', 'crab'],
          ['keeper', 'bellbat']],
  elite: [['barnacle'], ['tidewitch'], ['barnacle', 'rat']],
  boss:  [['admiral']],
};
