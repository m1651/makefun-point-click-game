# The Lighthouse Keeper's Last Letter

[![competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/m1651/makefun-point-click-game/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/m1651/makefun-point-click-game/reward.svg)

A complete, original point-and-click adventure game that plays offline in a
desktop browser from its own files. No network requests, no libraries — plain
Canvas 2D JavaScript, with WebAudio-synthesised tones only.

## The story

Dusk is falling over the bay, and the ship *Alder* is coming in — but the
shore light is dark. Maren, the elderly keeper of the lighthouse cottage, has
lost the key to her sea-chest, and inside the chest lies the last letter her
late husband Tomas ever wrote her. Help her find the key, open the chest,
read the letter, and light the lamp before the ship reaches the rocks.

## How to play

- **Click Maren** to talk to her. She remembers everything you have done, and
  her lines change as the story moves on.
- **Click the brass telescope** to look out over the bay and spot the ship —
  and the glint of the lost key by the cottage door.
- **Click the brass key** to pick it up, **select it in your satchel**, then
  **click the locked sea-chest** to open it.
- **Take the folded letter** from the chest and **click it in your satchel**
  to read it: Tomas's note tells you the lamp's wick must be trimmed first.
- **Click the oil lamp** to trim the wick, then **click it again** to light
  it. When the lamp burns, the *Alder* answers with her own light, and the
  ending plays.

Your satchel at the bottom of the screen holds two objects at most: the brass
key and the folded letter. A golden ring marks every hotspot you can use, and
the objective line under the title always says what to do next.

## Playing it

Serve `game/` with any static server (for example `python3 -m http.server`
from inside `game/`) and open `index.html` in desktop Chrome. The game needs
no network at all.

## Files

- `game/index.html` — the page; loads the stylesheet and the scripts below
- `game/style.css` — dialogue box, satchel strip and ending screen
- `game/state.js` — the game's flags, inventory and objective
- `game/scene.js` — paints the whole dusk scene on the canvas
- `game/dialogue.js` — Maren's lines, which remember what you did
- `game/inventory.js` — the satchel strip and its two objects
- `game/hotspots.js` — the clickable places and the puzzle chain
- `game/shots.js` — `?shot=` presets used only to take the screenshots
- `game/main.js` — boot, render loop, WebAudio tones, ending screen
- `screenshots/` — four real renders of the game in a browser
- `main.ts` — copies `game/` and `screenshots/` to the output dir and writes
  `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`

## License

MIT — see `LICENSE`.
