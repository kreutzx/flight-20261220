# RINGWARD ATLAS: thread 512 storm rings, chart 16 biomes, land 64 strips — 1024 sorties, 192 contracts, 96 refits, 180 feats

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

- **1024 sorties**: 128 chart missions (8 per biome) flown across **8 seasons**
  (Spring Thaw, Summer Thermals, Autumn Gales, Winter Whiteout, Monsoon
  Break, Aurora Dark, Harvest Haze, Solstice Glow) — key **T** re-deals the
  front, seed and contract
- **512 storm rings**: four charted ring legs per mission, threaded in order
  against the clock, each one lit, numbered, distance-labelled (430m,
  1166m…) and banked on the atlas map, with a named strip beacon ahead
- **64 strips**: four named airfields per biome with surfaces (grass,
  gravel, tarmac, ice, sand, rooftop), lengths, headings and elevations,
  drawn in the world with threshold lamps, windsock and hangar
- **192 contracts**: twelve jobs posted in every biome (mail, medicine,
  survey film, seed & tools, lighthouse oil, school books, river charts,
  festival banners, vaccine coldbox, tide gauges, orchard grafts, radio
  valves), each paying its bonus into your score on completion; the atlas
  ledger panel tracks contract, refit and next feat in every frame
- **96 refits**: 16 systems × 6 tiers (engine, propeller, wing kit, tanks,
  flaps, turbocharger, rudder, skis & floats, ring magnet, cargo winch,
  storm glass, night lamps, de-ice boots, gyro compass, cargo parachute,
  rain gutters), cycled with key **B** before takeoff
- **180 feats**: 36 flying virtues × 5 grades, judged from the sortie's own
  numbers at the graded landing debrief (A+ card, sink rate, centreline)
- **16 biomes**: Emerald Valley, Ember Canyon, Snowpeak Range, Coral
  Islands, Ashfall Volcano, Mistwood Lakes, Neon Night City, Storm
  Highlands, Golden Steppe, Bamboo Highlands, Crimson Mesa, Aurora Tundra,
  Lavender Coast, Sapphire Fjords, Amber Savannah, Frostpine Taiga — each
  with a river with sailboats and bridges, roads with cars, a railway with
  a lit-window train, a dense town of lit-window houses/spire/water tower/
  street lamps, hedged patchwork fields with hay bales, orchard rows,
  barns, silos, wind turbines, hot-air balloons, cloud shadows, traffic
  airliners with contrails and bird flocks
- **24 aircraft** with distinct handling, roundels and registrations
- **12 modes**: ring thread, cargo drop, canyon dash, strip landing, rescue
  sweep, photo survey, storm slalom, night beacon run, balloon escort,
  lighthouse relay, glacier survey, festival banner run
- **128 weather fronts**: 16 named systems (jet-stream ribbon, squall line,
  ridge rotor, katabatic drain, foehn wall…) rolling through 8 seasons,
  setting the wind, gust, rain and fog you actually fly in; the front panel
  reads wind, strip distance, surface, heading and elevation live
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
