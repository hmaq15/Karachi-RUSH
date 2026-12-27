# 1.6.5 — Handling Polish (Legacy Coupe)
Baseline / rollback: `bafc8c547fbed74162319bdc104e5323c8035ab7` (1.6.4 with default optics).
Canonical release: https://hmaq15.github.io/Karachi-RUSH/

## Changes
- R1 release followed by X/NOS now follows continuous, live-slip-dependent recovery. When boost starts during a meaningful residual slide, thrust starts immediately at a partial value and smoothly reaches full output in 0.20 seconds. Ordinary NOS and NOS held throughout an intentional drift are not ramped.
- A bounded tyre correction and yaw-rate change preserves sideways momentum during recovery; energy and total speed remain bounded. Countersteering still helps regain traction. Existing drift feedback follows actual residual slip; no added drift rewards or NOS.
- Refined longitudinal load transfer using actual longitudinal acceleration rather than sideways projection under grip; progressively blends original drift behaviour. Small high-speed analogue steering refinement and combined-grip adjustment. Subtle rear grip modulation with R2 while R1 is held.
- No external runtime, engine replacement, new assets or imported source. No changes to controls, shaders, flight solver, economy, map or other cars' driving configurations. Retain existing lens-default migration.

## Repository research (pinned)
- [Jolt WheeledVehicleController](https://github.com/jrouwe/JoltPhysics/blob/1173c8536eabc32c69c4cf6d0e150798d564c67e/Jolt/Physics/Vehicle/WheeledVehicleController.cpp) (MIT): combine longitudinal/lateral slip with load in a limited tyre impulse.
- [Chrono Fiala tire](https://github.com/projectchrono/chrono/blob/5bb9ea6e2ed97a4bbc2ae3ee921e10031e8c9aa4/src/chrono_vehicle/wheeled_vehicle/tire/ChFialaTire.cpp) (BSD-style): normal load, friction and coupled slip states.
- [ArcadeVehiclePhysics](https://github.com/benmcinnes/ArcadeVehiclePhysics/tree/2883b931c37d55682dc7d4b55551f55bd6d1d0bd) (MIT): smooth drift stickiness and preserve momentum.
- [Godot Easy Vehicle Physics](https://github.com/DAShoe1/Godot-Easy-Vehicle-Physics/tree/c392257f54f6ca537dc10bc5badad0c060f18982) (MIT): separately designed arcade/drift presets. README studied. Each license inspected. No third-party implementation copied.

## Tests
50 matched virtual DS4 scenarios / 12,931 fixed-step ticks per revision (3 normal-map scenarios, remainder isolated flat fixtures), plus 5 fixtures replaying the customer's actual DS4 input after initializing starting kinematics and 9 microsteer scenarios (1,769 extra ticks per revision). Replays are not an actual physical controller or whole user session.
- 160 km/h drift, X delay 0.23s: peak sideways correction 80.3 -> 48.9 m/s², residual slip 1m/s and slide <.05 at 0.70 -> 0.83 s.
- 220 km/h with X delay 0.23s: peak 108.9 -> 52.8 m/s², settle 0.75 -> 0.97 s. Across 12 cases, peak correction decreased; ordinary exit at 60–220 km/h stayed close to original. Real controller replay 5 cases peak sideways correction: 110.7/91.1/123.2/23.9/83.2 -> 52.7/62.2/53.8/23.9/48.6 m/s² (4 improved, light case unchanged).
- Same 0–60 1.35s; 0–100 2.37s; 60–0 10.38m; 100–0 28.53m. 220 natural / 300 NOS / 65 reverse caps, low analog triggers, equal-trigger cancellation, stationary burnout, L1 release launch, and simultaneous R1+X preserved. Seven other cars' matched trajectory samples numerically identical. Nine microsteer fixtures produced no drift; 220 km/h 35% stick yaw at sample 0.170 -> 0.160 rad/s.
- Five normal-map Moon Hunters sessions per revision using the same adaptive input policy and same seeds (42,164,627,165,73) in headless 2D fixed-step. Candidate rides/moons 5/6,5/4,5/2,4/3,5/8 vs baseline 4/3,5/10,5/4,5/8,5/6. Four of five completed all rides in both, neither got all 11 moons in these matched runs; earlier production 1.6.4 had a recorded win separately. Outcomes are sensitive to route and aim variation, not direct handling scores. No direct state modifications in full runs.
- Human DS4 subjective grade, HD520 rendering/performance and actual reactions must be checked on customer's hardware; do not declare 9.5+ accepted solely on automated measurements.

Candidate SHA256: `3cadd71ae5f0ce7872002c89803be2d104ad7e854b5c0a08e5fe816118474abe`

Label-only follow-up: menu footer / Low graphics restart version now match 1.6.5; cache revision 2. Physics source unchanged. Final served SHA256: `5d2a3d31bb67153d32115136bf158d621f81084de3fdd49a007a0fe9aca55fdc`.
