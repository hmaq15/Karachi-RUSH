# Karachi RUSH 1.6.9 · Flight & Glide

Legacy Coupe only. Moon Hunters remains the shared-mechanics benchmark, also exercised through Free Drive, Practice, Sea Trial, Local 1v1 (both gamepads; roam, race, tag) and Online Co-op (mock transport using real room callbacks). The optional ground-only race restriction remains intact.

- R1 glides; X hold provides directional powered flight; R1 + X keeps deployed wings and independently applies aerodynamic lift and NOS. Release either button to transition naturally. X taps and directional flips remain untouched.
- Glide controls toward an analog bank and pitch target, with damped angular rates, coordinated heading changes, and self-leveling only in glide. Free flight remains expressive; at altitude fine analog pitch/yaw response and reversal are refined, while near-ground controls preserve the jump baseline.
- Airfoil-like lift perpendicular to airflow with speed-dependent drag against airflow; no continuous hidden thrust. Descent recovery uses a bounded dissipative flare for upright, aligned glides near a surface. Bad landings still damage the car. Landing with R1 held immediately drifts.
- Co-op packets optionally contain validated Legacy Coupe flight orientation and wing deployment. Old packets remain accepted. All previously locked camera, input, haptic and road logic is preserved.
- Recorder retains existing columns and appends lift, drag, flare, angle of attack and bank target.

## Verification

Baseline: 1.6.8 commit 36e38ea00f770c27b76f742049483c91375ac7a7; SHA256 52ddc84dcae1c7472ea2ae6dd685c51e97cb5b526a44f8e9da61d0e5248c2ded.
Candidate HTML SHA256 13384c3098d0688e80ba3d07bc5c28c193d917513f983ece9be252df40f55211.

- Syntax check; 134 matched ground/flight/NOS cases (18,608 ticks) byte-identical fixture results. 94 jump/glide cases (67,965 ticks): 70 non-gliding cases unchanged; 24 intended glide-involving cases changed. All seven non-Legacy fleet jump and air fixture comparisons preserve movement.
- 35 matched aerial fixtures, 10,674 ticks. 220 km/h / 65% stick sustained bank 0.8s previously -146.30 degrees, now -25.15; neutral 1.0s -0.03 degrees vs -156.41. Heading change 4.84 degrees during bank; full-input bank peak 43.54 degrees.
- Fully deployed powered-glide crossover minimum wings 99.9997%, lift remains active; 300 km/h cap and 8s full NOS duration, recharge at 20 units/sec. Descent from 130m, 220km/h and -55m/s: pre-touchdown vertical speed -23.19 vs -62.34m/s in baseline; extreme low-speed or late approaches still unsafe.
- Mode fixture: 633 ticks per mode, both local seats independently; standard jump apex 3.841m across flight-enabled modes. Actual ground-only race disables tapping X jump. Online simulated room packet roundtrip preserves quaternion and powered-glide wings. Sea Trial real-map water sequence matched baseline. No claim of external multiplayer signaling or physical DualShock 4 hands-on.
- A complete Moon Hunters win is pending: five final standard simulated DS4 runs, including one with five rides/four moons; additional navigation attempts failed or incomplete. Hasan explicitly authorized deployment for physical DS4 playtest with this validation item open. Do not claim a 9.5+ human-feel score until tested.

## Research provenance

Reference-only review; original small JavaScript additions, no copied third-party files, assets or dependencies.
- RocketSim (MIT): https://github.com/ZealanL/RocketSim/tree/c2baacb8f4b441dd8505e63c2aeb5a1679b60b02 — independent boost and local angular control.
- RLUtilities (GPL-3.0, concepts only): https://github.com/samuelpmish/RLUtilities/tree/b9d1cdbd3965a24c6ecdc6d662ac7d6af2407ed7 — directional thrust and angular damping.
- Aircraft Physics (MIT): https://github.com/gasgiant/Aircraft-Physics/tree/141f2523cccbe24422cb9532420d28f50b84fbe2 — dynamic pressure, orthogonal lift, drag and gradual stall.
- Godot Aerodynamic Physics (MIT): https://github.com/addmix/godot_aerodynamic_physics/tree/c821c43ec7f75917569c37d3bd05501c69c1a1a6 — bank targets and feedback control.
- Simplified FlightSim (MIT): https://github.com/fbcosentino/godot-simplified-flightsim/tree/06cefe53b29e1e557530b277a1ad8c41dc915119 — game-oriented lift and drag.
- Gliderman (MIT): https://github.com/tinmarr/Gliderman/tree/6813e5da2292874d093a003d99b95553308887e6 — speed-aware control and powered gliding.

Rollback to the baseline commit using a scoped revert. Public URL is unchanged.
