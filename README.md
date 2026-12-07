# Lamplight — a point and click game

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/jas1229/musegame-point-click-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/jas1229/musegame-point-click-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206)

A small lighthouse on a rocky point at dusk. Maren, the keeper, has let the
lamp go out in the storm — and the freighter is due before dark. Click the oil
can by the crate and the matches on the windowsill, then climb to the lamp
room: oil first, then a light. Maren walks where you click, remembers what
you have done, and answers when you click on her.

An entry for the [make.fun best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206).

## Play

Open `game/index.html` in a desktop browser, or serve the folder and open
`http://localhost:8080`:

```sh
node serve.ts
```

Click a hotspot and Maren walks over and uses it. Click Maren to talk to
her. Click an inventory item (or press `1` / `2`) to select it; `Esc`
deselects. The lamp needs oil first, then the matches — the matches alone
do nothing without oil.

## How it is built

All art is drawn in code with Canvas 2D — no external images, fonts or
sounds. The game is static files under `game/` with no build step and no
network request at runtime.

- `game/src/config.js` — canvas size, layout, colours, hotspots
- `game/src/random.js` — the seeded RNG behind the staged screenshots
- `game/src/world.js` — state and rules: inventory, walking, the lamp puzzle
- `game/src/dialogue.js` — every line Maren says
- `game/src/render.js` — all canvas drawing
- `game/src/input.js` — mouse, touch and keyboard
- `game/src/shots.js` — the four staged screenshot states
- `game/src/sound.js` — tiny synthesized WebAudio blips
- `game/src/main.js` — boot and the game loop

`main.ts` (Node 22, standard library only) hands the game in: it copies
`game/` and `screenshots/` to `/output` and writes `/output/dossier.json`
with `buildDossier` from `vendor/makefun-game.ts`.

## License

MIT — see [LICENSE](LICENSE).
