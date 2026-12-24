# Karachi RUSH 1.5.2: classic handling restoration

## Source audit

- 1.4.7 authoritative handling: `8dd3eb5fdc64d4371ff5a82d0ed56415d232e806` (index blob `65f092c52bbb6bcbb8c0cf4b4810c09cab10c8e8`).
- 1.5.1 protected gameplay: `db34a6e6cd21e908751abe22f936de6e8ec9ef6b` (index blob `153f654d64fc96ea158085ac4d98de4107b21ce7`).
- Rollback: `stable-1.5.1`. Development: `handling-152`.
- Ground physics, flight, quaternion math, suspension, collision resolution, surface detection, launch, camera, core fixed timestep and update ordering were already identical in the relevant source sections. No replacement physics engine or new balance constants.
- 1.5.1 differed in controller layout inference, input edge buffering, persisted config migration, combat processing and intentional damage/knockback. Auto raw mapping could swap the logical Cross, Circle and Square despite unchanged standard-index buttons. No physical device available to prove which cause applied to Hasan's controller.
- 1.5.2 explicitly defaults to the 1.4.7 standard button map even with non-standard metadata; raw DS4 face mapping remains manually selectable. Once per controller profile, reset the classic steering, look, dead zone, face mapping, binding, Cross threshold and dedicated jump mode. Preserve rumble preference and subsequent manual edits. 
- Consolidate Cross edges into one sampler with 110 ms hold threshold, 10 ms release observation allowance only if thrust never engaged, and 10 ms polling (subject to browser scheduling). No long-press release jump after actual boost. Clear per-seat buffered input on pause and retain optional dedicated jump. Preserve Triangle combat fire and Share combat chords.
- Only combat optimization: reject dead/out-of-range targets before angle calculations; no targeting or damage rules altered. Version cache changed, all map, visuals, music, weapon effects, enemy and fare rules preserved.

## Exact controlled comparisons

Repeatable `qa/compare152.js` compares three sources with the same starts, fixed 60Hz steps, deterministic random seed, uniform road, interference disabled (traffic/NPCs/pickups/ramps/collision/roof removed **only in test**). Four scenarios (accel/brake/reverse, boost, drift, repeated jump/air), three input polling rates (20/30/60 Hz), keyboard and simulated DS4: **24 comparisons**. Sample 17 state fields after every step (position, velocity, speed, yaw, pitch, roll, steer, suspension, yaw rate, slide, NOS, boost, drift). Max absolute delta for 1.5.1 and 1.5.2 against 1.4.7 was 0 to eight decimal places across the tested traces.

| Measurement | 1.4.7 | 1.5.1 | 1.5.2 | Deviation |
|---|---:|---:|---:|---:|
| 0–60 mph (direct ground test) | 2.65 s | 2.65 s | 2.65 s | 0% |
| 0–100 mph (controlled trace) | 5.20 s | 5.20 s | 5.20 s | 0% |
| Max normal speed | 120 mph | 120 mph | 120 mph | 0% |
| Max boosted speed | 175 mph | 175 mph | 175 mph | 0% |
| Brake distance from ~60 mph (direct ground test) | 23.5317 m | 23.5317 m | 23.5317 m | 0% |
| Jump peak (held keyboard A) | 6.1830 m | 6.1830 m | 6.1830 m | 0% |
| Jump flight time (same) | 1.70 s | 1.70 s | 1.70 s | 0% |
| 60Hz DS4 drift trace peak drift metric | 22.55264 | 22.55264 | 22.55264 | 0% |
| 60Hz DS4 repeated jumps/boost trace peak height | 34.67072 m | 34.67072 m | 34.67072 m | 0% |
| Gravity | 17.5 m/s² | 17.5 m/s² | 17.5 m/s² | 0% |
| Fixed timestep | 1/60 s | 1/60 s | 1/60 s | 0% |

These are recorded scenario measurements, not universal braking/jump metrics. Full individual metrics for all 40 requested categories were not independently measured; equal source and state trajectories cover many indirectly. Camera source is unchanged, not separately numerically compared.

## Regression results

- `qa/controls152.js`: 9 combinations of standard, explicit raw DS4 and nonstandard metadata/standard-index buttons at 20, 30 and 60Hz; jump, held NOS, release, buffered tap between frames, semi/auto fire, camera switch, target lock, fallback jump, pause/map/recovery, drift+fire+Cross, repeated aerial Cross and active flight power. Pass.
- Existing reference harness `test147.js` on all three sources: dual simulated controllers, reconnect, split screen, powerups and collectible layout, roof respawn, drift/recovery, gravity, multiple jumps, inverted roll, wave dash, speed caps, 300 simulated seconds. Pass (2D fallback; 1.5.2 also stub WebGL path).
- Existing 1.5.1 combat harness on candidate: weapons, HUD, maps, both victory orders, time expiry, damage, all 12 combat effects, DS4 fire/lock, 300 simulated seconds; one campaign restart. Pass on 2D and stub WebGL. Cache harness pass.
- Headless Node 300s combat stress completed in 2.35 s in one 1.5.2 run with peak sampled JS heap ~74.6 MB; 1.5.1 comparison run 3.18 s/82.8 MB, different concurrent workload, not a reliable speedup measurement. Neither timing corresponds to real GPU FPS or controller latency.
- No physical Bluetooth DS4, Windows/i5/HD520 hardware or actual split-display controller test available; no guarantee of 30 FPS or reproduction on those devices. Browser timer samples can still miss a press entirely if the browser main thread stalls. Intentional enemy impact and powerup modifiers still affect motion. Profile migration is intentional; manual remaps are preserved after the first 1.5.2 load.

## Reproduce

From the repository root, retrieve references with `git show 8dd3eb5:index.html > 147.html` and `git show db34a6e:index.html > 151.html`. With Node and `@napi-rs/canvas` installed in a test environment, run `node qa/compare152.js` and `node qa/controls152.js index.html`. They do not add browser runtime dependencies. Original regression harnesses are reused locally.
