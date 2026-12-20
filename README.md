# RINGWARD ATLAS: thread 288 storm rings, chart 12 biomes, land 36 strips — 432 sorties, 96 contracts, 60 refits, 120 feats

[![make.fun competition](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/c/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/kreutzx/flight-20261220/rank.svg)](https://make.fun/c/best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/kreutzx/flight-20261220/reward.svg)](https://make.fun/c/best-flight-game-20261220-1200)

**Ringward Atlas** — a complete flight game for the
[make.fun best flight game bounty](https://make.fun/c/best-flight-game-20261220-1200),
played with keyboard and mouse in desktop Chrome. No build step, no network,
no image or audio assets: terrain, towns, aircraft, instruments and sound are
all procedural. Every headline count below is a registry in
`game/src/registry.js` validated at boot — if a count drifts, the hangar
board says so.

## What's inside

- **432 sorties**: 72 chart missions (6 per biome) flown across **6 seasons**
  (Spring Thaw, Summer Thermals, Autumn Gales, Winter Whiteout, Monsoon
  Break, Aurora Dark) — key **T** re-deals the front, seed and contract
- **288 storm rings**: four charted ring legs per mission, threaded in order
  against the clock, each one lit, numbered and banked on the atlas map
- **36 strips**: three named airfields per biome with surfaces (grass,
  gravel, tarmac, ice, sand, rooftop), lengths, headings and elevations,
  drawn in the world with threshold lamps, windsock and hangar
- **96 contracts**: eight jobs posted in every biome (mail, medicine, survey
  film, seed & tools, lighthouse oil, school books, river charts, festival
  banners), each paying its bonus into your score on completion
- **60 refits**: 12 systems × 5 tiers (engine, propeller, wing kit, tanks,
  flaps, turbocharger, rudder, skis & floats, ring magnet, cargo winch,
  storm glass, night lamps), cycled with key **B** before takeoff
- **120 feats**: 24 flying virtues × 5 grades, judged from the sortie's own
  numbers at the graded landing debrief (A+ card, sink rate, centreline)
- **12 biomes**: Emerald Valley, Ember Canyon, Snowpeak Range, Coral
  Islands, Ashfall Volcano, Mistwood Lakes, Neon Night City, Storm
  Highlands, Golden Steppe, Bamboo Highlands, Crimson Mesa, Aurora Tundra —
  each with a river, roads, a town of houses/spire/water tower, crop-row
  fields, cloud shadows, traffic airliners and bird flocks
- **18 aircraft** with distinct handling, roundels and registrations
- **8 modes**: ring thread, cargo drop, canyon dash, strip landing, rescue
  sweep, photo survey, storm slalom, night beacon run
- **72 weather fronts**: 12 named systems (jet-stream ribbon, squall line,
  ridge rotor, katabatic drain…) rolling through 6 seasons, setting the
  wind, gust, rain and fog you actually fly in
- Instruments lit in every frame: compass ribbon, speed/altitude tapes,
  airspeed, artificial horizon, altimeter, VSI, fuel, throttle, gear/flap/
  stall lamps, atlas minimap with course line and ring markers, stall,
  sink-rate and wind-shear warnings
- Flight model with throttle discipline, stall, flaps, gear, fuel burn,
  airframe damage, crosswind drift, three cameras (chase / cockpit /
  tower), campaign progression saved locally, procedural engine/wind audio

## Controls

Arrows/WASD fly · Shift/Ctrl throttle · mouse drag steers · wheel throttles ·
Space drops a crate / takes a photo · F flaps · G gear · C camera ·
T season · B refit · N next card · L final approach · P pause · H help ·
M sound · R restart · Enter start · Esc hangar.

## Run it

Serve `game/` with any static HTTP server and open `index.html`.
`main.ts` (Node 22, standard library only) hands the entry in: it copies
`game/` and `screenshots/` to `/output` and writes `dossier.json` with the
kit's `vendor/makefun-game.ts`.

Source is split one system per file under `game/src/`: `registry.js`
(biomes, strips, sorties, rings, contracts, refits, feats), `validate.js`,
`world.js` (seeded courses), `physics.js` (the aeroplane), `input.js`,
`render.js` (software 3D), `hud.js` (instruments), `screens.js` (hangar
board and debrief), `audio.js`, `main.js` (sortie logic and shot staging).

MIT licensed.
