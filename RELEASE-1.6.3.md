# Karachi RUSH 1.6.3 — Drive & Drift

Baseline: R17, commit c259ab33391f0241258f576725ff7a9cb40c7460. Scope: Legacy Coupe ground handling, simultaneous NOS + R1 drift (all eight cars), release version/cache. Existing camera, DS4 mappings/curves, haptic mixer, air/water/wall systems, maps and modes remain in place.

- Allow X-hold NOS to remain enabled while R1 is held. Ground L1/L2 braking still stops boost. Apply thrust consistently in drift momentum retention.
- Legacy Coupe: use filtered longitudinal acceleration for bounded front/rear load transfer; combine longitudinal demand with the speed-sensitive steering grip budget. Preserve R1-only deliberate drift and tune progressive grip recovery.
- Legacy Coupe: calibrate service braking for the agreed ranges without changing its straight-line acceleration or speed caps.

## Verification

Identical virtual standard DS4 inputs, JSDOM/canvas fallback, fixed 60 Hz simulation. 22 scenarios / 6,613 samples per revision: two normal-map sequences and 20 explicitly isolated flat-road fixtures. Fixtures disable terrain/collisions and set starting speed/car; they are not completed human gameplay or 3D visual tests.

| Metric | R17 | 1.6.3 | Target |
|---|---:|---:|---:|
| 0–60 km/h | 1.60 s | 1.60 s | 1.60 s |
| 0–100 km/h | 2.80 s | 2.80 s | 2.80 s |
| Natural / boosted cap | 220 / 300 km/h | 220 / 300 km/h | 220 / 300 |
| 60–0 km/h braking | 8.65 m | 12.48 m | 12–16 m |
| 100–0 km/h braking | 23.86 m | 34.17 m | 30–40 m |
| X + R1 boost ticks, 8 cars x 99 ticks | 0/792 | 792/792 | all eligible ticks |
| Boost while holding L1 or L2 on ground | 0 | 0 | 0 |
| Ordinary cornering intentional drift | none | none | none |

Normal-map drift test: X+R1 boost was enabled for all 69 combined-input ticks (previously zero); continued on releasing R1 and stopped on releasing X. Jump/boost/coast/landing trace ended at the same ground speed, 43.1 km/h, in both builds. Flat-road normal drift recovered to zero measured slip. Boost cap and eventual recharge to full passed. The brake-corner fixture showed reduced heading response under combined grip demand; full throttle heading changed from 21.1° to 18.1° at 80 km/h with 55% steering for 0.6 s. Full physical DS4, analog feedback feel, actual 3D rendering and Intel HD 520 performance remain unverified. No 9.5+ human acceptance claimed; check boosted drift control at high speed on a real road.

## Research inputs

Reviewed public documentation for benmcinnes/ArcadeVehiclePhysics (progressive drift transition), adrenak/Tork (separate longitudinal/lateral traction), Yurikada/forza-horizon-telemetry-monitor and richstokes/Forza-data-tools (input, speed, tire slip, suspension and longitudinal/lateral acceleration telemetry). These are conceptual references, not access to proprietary Forza physics and not copied code/assets. No third-party dependencies or assets were added.

Rollback: revert the scoped release commit to restore R17 and its service-worker version; verify deployed bytes.

## Recorder R1 (opt-in playtest capture)
Adds a menu **Record playthrough** control, local JSON input/physics logging, optional silent current-tab video (browser asks the user to select a tab), a visible recording indicator, explicit stop/download, automatic end-of-run stop, and a 45-minute recording cap. Input samples contain each reported button value/pressed/touched state, axes, mapped controls and monotonic timestamps; ticks include vehicle pose/motion, drift, NOS, health, mission and camera telemetry. Haptic events contain commanded motor strengths, not physically measured vibration. No upload, background collection or protected media is added. User must deliberately start and share exported files; download before a refresh. Recorder is off by default. No game physics or scoring changed.

QA: 240 virtual controller poll/physics samples; 5% R2, steering, X hold and R1 captured; start, stop, downloadable log control and video lifecycle (mock MediaRecorder) passed. Actual video permission and hardware encoder require the user's browser and consent.
