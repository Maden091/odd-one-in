[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Maden091/odd-one-in/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Maden091/odd-one-in/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# Odd One In

A high-contrast editorial spot-the-difference game built with pure HTML5 Canvas and procedural WebAudio (zero external assets).

## Features

- **4 distinct illustrated worlds** with saturated palettes and patterned architectural detail:
  1. **Breakfast Kitchen** (Coral & Teal)
  2. **Midnight Library** (Prussian Navy & Warm Amber)
  3. **Sunny Boardwalk** (Turquoise & Golden Sand)
  4. **Lantern Night Market** (Deep Plum & Crimson)
- **32 handcrafted differences** (8 per scene) mixing five anomaly types: absurd intruder swaps, missing objects, bold color shifts, comical size bloat, and pattern swaps.
- **Synchronized mirror crosshair** tracking across both panels via mouse or keyboard arrows (`Arrow` keys + `Enter`/`Space`).
- **Arcade scoring loop**: 120s timer per scene, streak multiplier (`x1`–`x6`), `-5s` miss penalty with panel shake, 3 pulsing hints per scene (`H`), accuracy tracking, star ratings, and procedural WebAudio feedback.

## Controls

| Input | Action |
| --- | --- |
| Click either panel | Bust an intruder |
| `Arrow` keys + `Enter` / `Space` | Move mirror crosshair and bust |
| `H` | Trigger pulsing hint beacon |
| `P` / `Esc` | Pause or resume |
| `M` | Toggle procedural audio |
| `R` | Restart current scene |
| `1` – `4` | Switch scenes |

## Running Locally

```bash
node serve.ts
# Open http://127.0.0.1:4173/
```

Validate entry structure and manifest:

```bash
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
