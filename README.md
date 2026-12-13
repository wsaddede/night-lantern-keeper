# night-lantern-keeper

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/wsaddede/night-lantern-keeper/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/wsaddede/night-lantern-keeper/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

The Night-Lantern Keeper is an original roguelike deckbuilder for the browser: keep a flooded clocktower, climb twelve floors of branching rooms, build a deck of lantern-craft, gather relics, and face the Drowned Admiral before he rings the thirteenth bell. No build step, no libraries, no network requests — vanilla JavaScript and hand-drawn SVG artwork, with WebAudio-synthesised sound.

## Run it

```sh
python3 -m http.server 8000 --directory game
# then open http://localhost:8000/ in desktop Chrome
```

## How it plays

- **Map:** each run generates a branching tower of 12 floors — fights,
  elites, rests, shops, mystery events and treasure caches — ending in the
  boss chamber. You choose the route; elites guard relics, rests heal or
  upgrade a card.
- **Combat:** draw 5 cards a turn, spend 3 Energy, and read each enemy's
  declared intent (attack / defend / buff / debuff) before you commit.
  Attacks, skills and powers; Block, Burn, Weak, Exposed and Strength;
  multi-enemy fights with target selection, a Kindling rule (every third
  card each turn refunds 1 Energy), and a two-phase boss.
- **Deckbuilding:** a 10-card starter deck grows through post-combat
  three-card rewards, shop purchases and card removal, rest-site upgrades,
  events, and 10 relics with real mechanical effects. 32 original cards
  across common, uncommon and rare rarities, every one upgradeable.
- **Controls:** click to play a card (click an enemy to target), `1`–`5`
  to select, `E` or Space to end the turn, `D` to view your deck, `Esc`
  to cancel.

## Layout

- `game/index.html` — page shell
- `game/src/main.js` — game state, screens, combat flow, input
- `game/src/cards.js` — card and relic catalogue
- `game/src/enemies.js` — enemy catalogue and encounter tables
- `game/src/map.js` — branching tower generation
- `game/src/combat.js` — damage/status arithmetic and intent rolls
- `game/src/art.js` — all SVG artwork (cards, creatures, icons)
- `game/src/audio.js` — WebAudio sound synthesis
- `game/src/style.css` — the flooded-tower look
- `main.ts` — copies `game/` and `screenshots/` to the output directory
  and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — four JPEG renders of the game itself, from the
  `?shot=` scenes (combat cover, map, reward, boss)

Screenshot staging: `index.html?shot=combat|map|reward|boss` loads a fixed
mid-run scene; `?seed=N` starts a run from a given seed.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wsaddede&utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
