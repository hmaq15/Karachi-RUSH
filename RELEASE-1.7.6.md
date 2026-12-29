# Karachi RUSH — steering, shooting and optimization candidate

Status: approved for deployment as 1.7.6. Live 1.7.5 R2 commit 6dad987f8ef4ca5a6d30e341bba15676070b51a0. Combined candidate SHA256 11689be3f98300df01182ab303899bfb73d168bfe19cc875a4a0fc4cceafae36. Based on R2.1 prefire contact and permanent range candidate, plus tested steering, camera and optimization patches. No dependency or weapon-damage changes.

## Matched Moon Hunters replay
Actual game fixed-step loop driven by virtual standard DS4 controls; deterministic seed, same controller policy, not physical play. 2/3 full wins on each version, same fare-timeout failure seed 175. Across all runs, direct hits 219/269 (81.4%) → 255/300 (85.0%); seed 176 score 16273→16876, 81→100 HP. Seed 177 score 15843→17514, 82→95 HP. Both wins each 11/11 and 5/5. No page errors. See integration-summary.json.

## Steering
133 matched controlled fixtures, 8 integrated real-map steering loops, and 30 focused powered checks plus 8 loops. No browser/GL errors. Ordinary road at 220 km/h: 34.14→37.55 deg/s, radius 102.6→93.2 m, T90 200→167 ms. Raw 40% steering exact; 85% is 91.6% full yaw instead of saturation. Glide 300 natural full input, 151.2→126.0 m radius, T90 467→400 ms; powered 300 radius161.4→137.9 m, T90 467→417 ms, full 300km/h and thrust preserved. Fine glide <=40% unchanged. 58 locked-case fixture traces exact; no-R1 powered flight/roll, R1 drift, ordinary low speed, brakes, ground NOS and other cars preserved in assessed scenarios.

## Shooting and camera
R2.1 exact pre-fire touch lock carried forward. Balanced acquisition on first contact tick; 15 preset/override cases, unobstructed seven-gun hit/destruction and range four-bullseye tests passed (combined build) with no GL or page errors. Camera RMS jerk 951.3→762.3 rad/s³ (-19.9%); 90% yaw rate 83→100 ms, reversal and settle unchanged. Manual/Light no lock, no auto-fire. Subjective scores provisional until real DS4 test.

## Optimization
Actual physical R2 playtest 46.5 FPS, P99 122ms, recording 7.22 FPS. In isolated repeated user-input trace 18,386 rows x94, exported JSON byte-identical, retained tick store ~24.79 MB→15.75 MB (-36%); garbage-collected heap ~24.79→.16 MB; median ingestion 47.1→38.6ms. Steady FFA HUD DOM mutations 3500→0 per 500 calls; same display/text. Combined actual in-browser record start/stop/export passed (video and input log ZIP). Asynchronous opt-in GPU diagnostics. Short SwiftShader real-RAF samples mixed and not comparable to real HD520 performance. No verified actual gameplay FPS gain; optimization remains pending physical user playtest. No change to frame physics or graphics quality for performance.

## Release
Rollback: 6dad987f8ef4ca5a6d30e341bba15676070b51a0. Release changes only the version labels and cache identifier relative to the exact tested candidate. User physical DS4 playtest is required before locking revised feel and optimization grades.
