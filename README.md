# seven-lies-pasar-malam

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/oxrhein/seven-lies-pasar-malam/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/oxrhein/seven-lies-pasar-malam/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

**SEVEN LIES AT PASAR MALAM — 12 scenes, 84 planted differences, 3 wrong clicks ends the night.**

A spot-the-difference game across twelve Indonesian night scenes: Pasar Malam, Warung Kopi,
Stasiun Kota, Pelabuhan, Taman Kota, Pasar Pagi, Bengkel Bang Udin, Perpustakaan,
Pantai Selatan, Sawah Sore, Terminal Bus and Rooftop Jakarta. Each scene is a pair of
near-identical SVG pictures — the truth on the left, the lie on the right — hiding exactly
seven planted differences: objects vanish, change colour or shade, shift, grow, flip, or a
sign quietly re-spells itself. Later scenes lie more subtly. Click a difference on either
picture; a wrong click costs 8 seconds and one of three hearts. Fast finds chain a ×2…×5
streak multiplier, hints ring the neighbourhood (never the answer), and a shareable seed
replays the same 84 lies for a friend. Mouse and keyboard (arrows/WASD + Tab + Enter, H
hint, P pause, M mute), WebAudio sound, fully offline, no external assets.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
# or just open game/index.html in a desktop browser
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```
