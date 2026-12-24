# Karachi RUSH 1.5.4 — grounded handling

## Scope and source audit

- 1.4.7 gold-standard reference commit: `8dd3eb5fdc64d4371ff5a82d0ed56415d232e806`; verified index blob `65f092c52bbb6bcbb8c0cf4b4810c09cab10c8e8`. The separate classic page is unchanged.
- 1.5.3 locked combat/gameplay commit: `c0f861cf9a4a18766946d8835867b6b5444dcab4`; verified index blob `1b0ac83af0638bcf45141a8845de300f86cb242a`. Rollback branch: `stable-1.5.3`. Development branch: `handling-154`.
- The existing shared solver let ordinary steering create large lateral velocity through rotating momentum into the car's body frame; it retained that slip via weak damping, reduced longitudinal progression through projection, and scored any sufficiently large sideways velocity as a drift, regardless of handbrake. Both baseline versions reproduced the symptom in controlled tests. This is not a newly identified change in the underlying 1.4.7 physics formula.
- Normal grip now uses bounded speed-dependent steering, small steering compliance, exponential lateral recovery and separate longitudinal force. Residual drift is blended into normal handling over 200 ms. Loose surfaces retain some physically induced slip. R1/W alone permits deliberate drift scoring/effects.
- The original rear-slip solver is retained at full handbrake; turn entry/exit use a continuous grip blend. Low-speed ground throttle has additional pull and shorter shifts; L2 now brakes to near-zero and immediately begins reverse without an extra shift delay; L1 is independent braking. Base NOS force, gravity, all aerial math and speed caps unchanged.
- All weapons, control bindings, damage, Moon counts, combat balance, campaign, map, graphics, audio and multiplayer retained. Regression stress encountered a pre-existing missing waypoint altitude that could generate NaN enemy position. The only necessary non-handling code fix is defaulting a missing/non-finite target altitude to ground Y=0. No AI difficulty, attack, or weapon change.
- Persistent settings, input polling and timestep are unchanged from 1.5.3. Diagnostic gameStatus now exposes physical lateralSlip separately from intentional drift and gripBlend. Version/offline cache bumped.

## Repositories

Suitability estimates based on concept fit and implementation cost, not measured benchmarks. Spacejack/carphysics2d (95 concept fit, MIT per README; individual source path could not be retrieved), APEX Drive (94, handbrake-controlled rear grip design; license not established), SergeyMakeev/ArcadeCarPhysics (92, MIT listed, normalized friction and drive force curve, Unity-specific), pmndrs/cannon-es (91, MIT, examined RaycastVehicle.ts longitudinal/rolling friction and braking separation). Reviewed available docs/source of listed references; no third-party code or runtime dependency imported. Adapted general grip, lateral alignment, independent longitudinal drive and handbrake control concepts in our own existing JS solver. No external asset, rendering or flight changes.

## Measurements

Identical deterministic dry road scenarios, no traffic, obstacles, power-ups, NPCs or terrain interference other than a test-only enhanced supply for boosted speed. All comparisons use fixed 60 Hz physics with 15/20/30/60 Hz input polling; keyboard and simulated standard DS4. 24 combinations across three builds; eight scenarios each (192 scenario traces). Values below from 60 Hz simulated DS4 unless specified. Reverse test begins at +30 mph to -10 mph; forward change begins at -15 mph to +10 mph. Brake is L1 from 60 mph to within .22 m/s of zero. Drift recovery = elapsed from release until lateral speed below 10% of initial release slip or 1m/s. Turning radius derived from instantaneous speed / yaw rate (not trajectory radius during drift).

| Metric | 1.4.7 | 1.5.3 | 1.5.4 |
|---|---:|---:|---:|
| 0–30 MPH | 1.22 s | 1.22 s | 1.03 s |
| 0–60 MPH | 2.65 s | 2.65 s | 2.27 s |
| 0–100 MPH | 5.22 s | 5.22 s | 4.67 s |
| Normal maximum MPH | 120 | 120 | 120 |
| Boost maximum MPH | 175 | 175 | 175 |
| Normal corner peak lateral slip | 13.46 m/s | 13.46 m/s | 0.49 m/s |
| High-speed corner peak lateral slip | 26.98 m/s | 26.98 m/s | 0.64 m/s |
| Normal corner unintentional drift ticks (>2.3m/s) | 108 | 108 | 0 |
| Intentional drift peak lateral speed | 22.20 m/s | 22.20 m/s | 22.30 m/s |
| Drift recovery | 0.30 s | 0.30 s | 0.217 s |
| Forward to reverse 30 to -10 mph | 1.53 s | 1.53 s | 1.25 s |
| Reverse to forward -15 to 10 mph | 0.83 s | 0.83 s | 0.68 s |
| Brake distance, L1 | 21.99 m | 21.99 m | 17.77 m |
| Initial turn yaw response to .25 rad/s | .083 s | .083 s | .133 s |
| Steady turn radius (sample at 1.5 s) | 12.26 m | 12.26 m | 50.24 m |
| Reverse cap | 31.32 MPH | 31.32 MPH | 31.32 MPH |

The larger radius is intentional: the old car rotated and slid sideways while normal steering. New steering follows a grippier arc; keyboard is more aggressive than analog partial steering. No guarantee of subjective steering preference; this needs user playtesting. Peak drift speed is not necessarily drift angle or total drift duration. The harness samples actual trajectory velocity, not only HUD or scoring flags.

## Regression tests

- Ground harness: 15/20/30/60Hz keyboard and simulated controller, all acceptance assertions passed, zero unintended drift ticks; intended drift and under .40s release recovery, speed caps, single direction transition. Normal and boost caps unchanged.
- Existing test147 on candidate: two independent simulated DS4s, reconnect, local split screen, race/tag, pickups/roof, flight release, air jumps and rolls, wave dash, 300 seconds simulated free driving; pass on Canvas 2D and mocked WebGL.
- Existing test151 on candidate: all seven weapon types, twelve combat effects, map/HUD, both victory orders, time expiry, damage, simulated DS4 Triangle fire/lock, 300 simulated seconds of combat; pass on Canvas and mocked WebGL after missing-altitude guard. Campaign restarts are expected game-over conditions, not application crashes.
- controls154: standard, explicit raw and nonstandard-reported/standard-index mapping at 15/20/30/60 Hz; jumps, holds/releases, weapon firing, camera, lock, fallback and combined drift/fire/jump; pass.
- Offline service worker unit harness pass. Cache includes untouched classic reference.
- 300s combat stress test Node CPU elapsed approximately 2.38s with peak sampled heap 77 MB (Canvas), not actual rendered FPS. No physical DS4/Intel HD 520 or true GPU available; 15/20/30/60 are simulated polling rates, not actual measured hardware frame rates. Real feel, physical Bluetooth latency and hardware frame rate must be evaluated by the player.

## Reproduction

From repo root:
`git show 8dd3eb5:index.html > 147.html`
`git show c0f861c:index.html > 153.html`

Install @napi-rs/canvas in a Node test environment only. Run `node qa/handling154.js` and `node qa/controls154.js index.html`. No browser runtime dependencies added.
