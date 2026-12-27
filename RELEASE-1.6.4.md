# Karachi RUSH 1.6.4 — Grip & Drift

## Scope
Legacy Coupe ground handling only; other seven fleet cars retain matching input/physics trajectories in controlled drift/NOS tests. Transition mechanics, 220 km/h natural / 300 km/h NOS cap, 65 km/h reverse, existing burnout, 5-second NOS recharge, control mapping, map/modes, scoring, R7 optical shader and recorder are retained. Release follows Hasan's explicit request to implement and deploy the researched 9.5+ handling plan. Prior R7 is rollback target bd7c5cfee891fcc0b004864084e96f2a5b7d3f75.

- R1 release begins a smoothstep, slip/velocity-dependent rear grip blend rather than uniform linear decay. Early countersteering modestly accelerates recovery, but input remains responsive. The momentum-retention path fades through recovery; no extra speed impulse, no drift score/NOS reward after R1 release.
- Separate residual physical slip feedback (smoke, tyre sound, haptics, HUD, camera heading); intentional drift scoring is unchanged. Camera body/course mix no longer jumps at the 10% slide threshold.
- Reduce exaggerated drift longitudinal loss at throttle, preserve lateral velocity and cap speed. Countersteer response is faster while holding R1 and progressive during exit.
- At increasing speed, shape small steering inputs for precision and reduce excess lateral yaw authority; full ordinary low-speed steering remains intact. Existing front/rear load transfer influences combined turn authority during brake/acceleration.
- Low analogue trigger pressures provide finer creep without changing full R2/L2, equal trigger cancellation, L1 braking or burnout. Air/water/wall/boost/drift pedal paths unchanged.
- Recorder appends physical drift feedback and recovery time; R7 post-processing unchanged.

## Source inspiration
Original code only, no new dependencies or copied external code: benmcinnes/ArcadeVehiclePhysics (MIT, explicit separate entry/exit curves; revision 2883b931c37d55682dc7d4b55551f55bd6d1d0bd), DAShoe1/Godot-Easy-Vehicle-Physics (MIT, speed-sensitive steering and combined grip; c392257f54f6ca537dc10bc5badad0c060f18982), dalzein/driftjs (MIT, velocity/course separation; 6cca4900b0c330825358fe6067ef4751827a3ef0), Project Chrono transient Fiala tire model (BSD-style; 5bb9ea6e2ed97a4bbc2ae3ee921e10031e8c9aa4). Additional reference repositories inspected in earlier research; no license-uncertain code imported.

## Matched virtual DS4 verification
35 matched scenarios, **10,315 ticks per build**: 32 controlled fixtures and 3 real-map sequences (training combo, training flight, normal-map Moon Hunter input route). Fixtures deliberately exclude traffic, pickups and terrain collisions; not a claimed full game win. Both test routes use unchanged browser Gamepad mapping. Selected measurements (seconds from first control tick; rounded):
| Metric | R7 | 1.6.4 |
|---|---:|---:|
| 0–60 km/h | 1.35 | 1.35 |
| 0–100 km/h | 2.37 | 2.37 |
| 60–0 brake distance | 10.38m | 10.38m |
| 100–0 brake distance | 28.53m | 28.53m |
| reverse after 1s | 54.7km/h | 54.7km/h |
| reverse cap | 65km/h | 65km/h |
| 5% R2 after 1s | 5.5km/h | 1.4km/h |
| 25% R2 after additional 1s | 21.8km/h | 15.1km/h |
| equal R2/L2 from rest | 0 | 0 |
| L1+R2 stationary burnout | 120/120 ticks | 120/120 ticks |
| release L1, 2s | 86.3km/h | 86.3km/h |
| 80km/h normal drift settling | 0.32s | 0.63s |
| boosted drift settling | 0.47s | 0.75s |
| 60/100/160/220 km/h drift exit, right | 0.35/0.38/0.43/0.45s | 0.65/0.65/0.70/0.75s |
| 300km/h sustained NOS drift exit | 0.50s | 0.85s |
| NOS+R1 active ticks all eight cars | 792/792 | 792/792 |
| ordinary steering drift activation | 0 | 0 |

Normal-map Moon Hunter route reached 300 km/h after combined NOS/drift exit without damage; normal drift / exit and braking worked. All seven non-Legacy cars' matched controlled drift/NOS trajectories identical. Syntax check passed. R7 post shader source unchanged. Physical DS4 actual feel and real hardware FPS require Hasan's playtest; no 9.5 subjective grade claimed.

### Lens-default hotfix
User requested normal live URL to have the existing R7 optics enabled without query parameters. One-time versioned setting migration restores Follow system for legacy Off selections, including the user recording where lensSetting=0; respects OS reduced motion and all subsequent deliberate Off selections. No shader, physics, camera, control, score, or UI geometry changes.
