# Karachi RUSH 1.5.5 — ground handling responsiveness

## Baseline and scope
- Main baseline: 1.5.4 commit 1082aebadf8f04a057f573eb56c04af1824e82fe, blob d55459bb98e5ec85848da51f0577a5105bf75420. Rollback: stable-1.5.4.
- Reference: original 1.4.7 (blob 65f092c52bbb6bcbb8c0cf4b4810c09cab10c8e8) untouched. Previously measured 0–60 in 2.65s, 0–100 in 5.22s and substantial normal-steer slip.
- The prior ground solver had a low drive curve, rear traction cap, shift power cut, restrictive normal yaw cap and slow steering response. Mass divides back out of the longitudinal model: lowering mass alone would not address the issue.
- Rebalanced ordinary throttle using a declining speed-dependent force curve and stronger longitudinal traction. Reverse has its own stronger traction/force; L1 remains braking only, L2 remains brake-to-reverse. Gear transitions run shorter with less torque interruption. Higher normal yaw authority, faster directional reversal, and faster lateral grip recovery with bounded residual slip. R1/W controls intentional drift; full held rear-slip solver retained. No change to base ground boost contribution (+32), its speed limits, air input smoothing, aerial mechanics, gravity, camera, combat, campaign, map, or split-screen rules. No mobile UI merged; previously unpublished touch experiment kept separate.
- Actual simulation step remains 1/60s, input sampled each render; frame catch-up capped at 0.20s as before. At <5 FPS the cap can slow simulation relative to wall clock, and a slow renderer lengthens input latency. Deliberately preserved it to avoid changing timers or flight and causing frame catch-up spirals. Use Performance graphics if needed. No actual hardware FPS measured here.

## Reference implementations
Reviewed sources and design docs: SergeyMakeev/ArcadeCarPhysics (MIT, speed curves and normalized lateral friction; source directory inaccessible), DAShoe1/Godot-Easy-Vehicle-Physics (MIT, inspected addons/gevp/scripts/vehicle.gd braking, speed-dependent steering and countersteer), pmndrs/cannon-es (MIT, inspected src/objects/RaycastVehicle.ts separate longitudinal/braking and lateral impulses), dalzein/driftjs (MIT, inspected public/drift.js tuning: speed-dependent steering, independent brake/reverse, lateral velocity decay and temporary grip loss), spacejack/carphysics2d (MIT, README and license verified, source file retrieval failed). Adapted ideas into the existing JS solver; no upstream code/assets copied or additional dependencies needed.

## Controlled physics results
160 traces: 2 builds × 4 simulated polling rates (15,20,30,60 Hz) × keyboard and simulated standard DS4 × 10 scenarios. Same dry-road fixed-step environment, no collisions, NPCs or traffic; no boost supply except speed-cap test. Values below use 60 Hz simulated DS4. Speed is not real-world calibrated.

| Metric | 1.5.4 | 1.5.5 |
|---|---:|---:|
| 0–30 mph | 1.033 s | 0.667 s |
| 0–60 mph | 2.267 s | 1.433 s |
| 0–100 mph | 4.667 s | 2.767 s |
| 30 to -10 mph | 1.250 s | 0.633 s |
| -15 to 10 mph | 0.683 s | 0.433 s |
| L1 stopping distance from 60 mph | 17.77 m | 11.02 m |
| L1 stopping time from 60 mph | 1.35 s | 0.85 s |
| Low-speed corner radius (10 m/s start, 80% stick, coasting, sample at 1.5s) | 8.02 m | 5.33 m |
| Normal turn yaw response to 0.25rad/s | 0.133 s | 0.050 s |
| Steering reversal response (15 m/s coasting start, +80% to -80% stick) | 0.233 s | 0.100 s |
| Normal corner peak lateral slip | 0.494 m/s | 0.545 m/s |
| High-speed corner peak lateral slip | 0.644 m/s | 0.647 m/s |
| Unintended drift events in normal/high/low/slalom tests | 0 | 0 |
| Intentional drift peak lateral speed | 22.30 m/s | 22.31 m/s |
| Drift recovery (≤10% release lateral speed or 1m/s) | 0.217 s | 0.150 s |
| Normal / boost cap | 120 / 175 mph | 120 / 175 mph |

All acceleration and forward-to-reverse goals passed at every simulated polling rate. Keyboard release recovery 0.117s, DS4 0.15s. Reverse direction changes once. Low-speed radius is instantaneous speed/yaw rate, not exact path measurement. New steering at high speeds is more authoritative and full throttle comes up faster, which may take adaptation; subjective feel needs player validation.

## Regression QA
- test147: split-screen, independent simulated DS4 inputs, aerial motion/rolls, pickup respawn, drift, 300s simulated drive: Canvas 2D and mocked WebGL passed.
- test151: seven weapons, twelve combat/power effects, HUD, map, time expiry, victory orders and 300 simulated seconds of combat: Canvas 2D and mocked WebGL passed. The pre-existing player pickups can change the selected gun if the quicker car reaches a pickup during a controller test: adjusted only QA fixture to disable pickups during isolated Triangle test, not in production.
- controls155: standard/raw/nonstandard-reported layouts, 15/20/30/60 Hz polling, Cross tap/hold/release, Triangle semiauto/auto, camera, power, combined drift+fire+jump, reset/pause/map, active flight. Passed.
- Service worker cache test passed. Index and cache changes only; original classic file untouched.
- Hardware limitations: no physical DualShock or Intel HD 520 or true hardware GPU testing. Simulated input frequencies not measured FPS. Performance fallback and adaptive resolution unchanged. Real responsiveness, device performance and subjective handling must be tested on actual hardware.

## Reproduce
From repo root obtain baseline: git show 1082aeb:index.html > 154.html.
Run Node test environment with @napi-rs/canvas installed only for tests:
node qa/handling155.js
node qa/controls155.js index.html
Use existing test147/test151 harnesses and swtest.
