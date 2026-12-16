[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Maden091/odd-one-in/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Maden091/odd-one-in/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# Odd One In

**Odd One In** is a comedy-first procedural Spot the Difference game built with vanilla HTML5 Canvas, editorial print styling, and procedural WebAudio synthesis — zero external image or audio assets.

Four everyday rooms are crashed by blatantly out-of-place intruders (a tuxedo penguin on the kitchen counter, a retro rocket wedged in the library shelf, a grizzly bear in sunglasses inside a washing machine, a snowman chilling in a rooftop greenhouse). Every difference is a full-object visual gag designed to read at a glance.

## Scenes (4 × 8 = 32 Differences)

1. **Tropical Kitchen** — Dapper Penguin, Disco Ball Lamp, Nosy Giraffe, Soup Octopus, Sink Shark, Pizza Clock, Chef T-Rex, Cool Rubber Duck
2. **Quiet Library** — Shelf Rocket, Newspaper Owl, Traffic Cone Lamp, Armchair Astronaut, Desk Campfire, Globe Pretzel, Rug Periscope, Stand Flamingo
3. **Cozy Laundromat** — Spin-Cycle Knight, Washer Aquarium, Shades Grizzly, Detergent Cactus, 777 Slot Machine, Window UFO, Ice Cream Cart, Reading Robot
4. **Rooftop Greenhouse** — Hot-Air Balloon, Crystal Chandelier, Shelf Pelican, Tropical Snowman, Bench Bowling, Potted Hydrant, Treasure Chest, Three-Eyed Alien

## Controls & Mechanics

- **Click either panel** (`ORIGINAL` or `ODD ONE IN`) to bust an intruder.
- **Wrong click**: `-5s` time penalty, localized shake, and red `X` feedback.
- **Streak bonus**: consecutive hits build a score multiplier and climb a pentatonic marimba scale.
- **Limited Hints**: 3 hints per scene highlight an unfound target on both panels.
- **Keyboard shortcuts**: `H` Hint · `M` Mute/Unmute · `R` Restart Scene · `1`–`4` Switch Scene · `Enter`/`Space` Start or Next Scene.

## Running Locally (Node 22+)

```bash
# Verify entry integrity and print summary/endpoints
node main.ts

# Start the local static server (default http://127.0.0.1:4173/)
node serve.ts
```

## Deterministic Screenshot States

- `?shot=title` — Immediate two-panel cover gameplay of Scene 1 (Tropical Kitchen).
- `?shot=play` — Scene 1 mid-game with 2 intruders found, rings on both panels, progress dots, and streak HUD.
- `?shot=platform` — Scene 2 (Quiet Library) with 1 intruder found.
- `?shot=complete` — Scene completion summary card with stars, score, time left, and accuracy.

## License

MIT — see [LICENSE](./LICENSE).
