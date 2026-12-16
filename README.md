[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Maden091/odd-one-in/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Maden091/odd-one-in/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# Odd One In!

![License: MIT](https://img.shields.io/badge/license-MIT-ffd426.svg)
![Worlds & Oddities](https://img.shields.io/badge/content-4%20Worlds%20%C2%B7%2032%20Oddities-e63946.svg)
![Offline Ready](https://img.shields.io/badge/runtime-100%25%20Offline%20HTML5-0b6380.svg)

**Odd One In!** is a vivid, hand-inked browser spot-the-difference game across four colorful comic worlds packed with 32 bold, comical visual swaps.

## Four Worlds, 32 Oddities

1. **Sunnyside Kitchen** — Sunny morning kitchen with turquoise tiles, checkered linoleum, and 8 absurd surprises (octopus cookie heist, incognito cactus, bowtie cuckoo frog, scuba teapot, rubber-duck pancakes, toasted argyle socks, chef ginger cat, and King Pineapple).
2. **Midnight Library** — Deep royal-violet library with starry gothic windows, mahogany shelves, and 8 mischievous swaps (DJ barn owl, coffee-drinking penguin portrait, propeller-beanie bust, flamingo ink quill, toadstool banker lamp, disco-ball globe, cheeseburger spellbook, and comic-reading pajama hound).
3. **Sunset Boardwalk** — Saturated tangerine-coral sunset over electric turquoise waves with 8 coastal gags (tennis-ball ice cream cone, giant duck hot-air balloon, pepperoni pizza umbrella, sprinkled donut lifebuoy, UFO sandcastle heist, Captain Seagull, boxing-glove crab, and claw-machine cat).
4. **Lantern Night Market** — Deep teal night sky lit by glowing vermilion and marigold paper lanterns with 8 street-market twists (pufferfish lantern, octopus ramen bubble bath, caped Super Banana, DJ Lucky Cat, dumpling-steamer ducklings, lollipop chopstick jar, yellow submarine goldfish tub, and aviator Shiba scooter).

## Gameplay & Features

- **Live-Gameplay Cover**: Full-bleed dual scene panels right on launch with animated props and comical swaps visible immediately.
- **Twin-Loupe Mirror Crosshair**: Synchronized magnifying reticle across both panels for mouse and keyboard players alike.
- **Score, Streaks & Juice**: Stamp rings, comic discovery callouts, `x2` / `x3` streak multipliers, color-shifting 120-second timer bar, 3 radar hints per world, `-5s` miss penalty with screen shake, WebAudio sound effects, confetti bursts, and a 3-star Case File completion dossier.

## Controls

| Action | Mouse | Keyboard |
| --- | --- | --- |
| Aim mirror crosshair | Move pointer on either panel | `Arrow Keys` / `WASD` |
| Spot oddity | Click either panel | `Space` / `Enter` |
| Hint radar | Click **Hint** | `H` |
| Pause / Resume | Click **Pause** | `P` / `Esc` |
| Mute / Unmute audio | Click **Audio** | `M` |
| Restart world | Click **Restart** | `R` |
| Switch world | Click world tabs `1`–`4` | `1`, `2`, `3`, `4` |

## Running Locally

Requires Node.js 22+ (no npm install or build step needed):

```bash
# Play in your browser at http://127.0.0.1:4173/
node serve.ts

# Validate entry files, screenshots, and dossier integrity
node main.ts
```

## Project Structure

- `main.ts` — Root validation and make.fun dossier entrypoint.
- `serve.ts` — Zero-dependency local HTTP server for `game/`.
- `game/` — Standalone offline playable game (`index.html`, `styles.css`, `app.js`, `scenes.js`, `audio.js`).
- `screenshots/` — Four `1280x760` gameplay captures (`1-play.jpg`, `2-title.jpg`, `3-platform.jpg`, `4-complete.jpg`).
- `shots.json` — Screenshot manifest.
- `vendor/makefun-game.ts` — Bundled make.fun dossier library.

## License

Released under the [MIT License](LICENSE).
