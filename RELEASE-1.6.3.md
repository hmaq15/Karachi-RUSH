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

## Recorder & Pedals R2 (2026-12-28)

- Record with exactly two controls: **Start/Stop recording** and **Save recording**. Captures the game canvas, gameplay HUD/overlays and DS4 telemetry locally in the same session. No desktop/tab-sharing permission dialog. Save generates one valid ZIP containing `input-log.json` and encoded `gameplay.webm` (or MP4 if supported); if encoding actually fails, show an explicit log-only warning. No uploads or audio. 30 fps capture cap and maximum 960px source width; 45-minute cap retained. Download before refreshing.
- Legacy Coupe only: stronger nonboost/non-drift acceleration and braking; faster reverse (65 km/h cap), preserving 220/300 km/h forward caps; equal R2/L2 cancels, unequal pressure uses the difference. L1 remains independent.
- L1 + R2 deliberate stationary RWD burnout: independent rear-wheel rotation, smoke and high RPM; brake holds car at zero speed. Releasing L1 resumes normal drive. Does not award fake drift points or change the haptic mixer.
- Gradual speed lines from ~85 km/h, at up to 30 Hz, rather than 216 km/h. Camera position, FOV, mapping and locked R17 haptic mixer remain unchanged.

### R2 validation against Recorder R1

27 paired virtual DS4 scenarios, 7,483 physics samples per build (controlled flat fixtures explicitly distinct from two real-map sequences). Numerical results:

| Check | R1 | R2 |
|---|---:|---:|
| 0–60 km/h | 1.60 s | 1.35 s |
| 0–100 km/h | 2.80 s | 2.37 s |
| 60–0 km/h L1 | 12.48 m | 10.38 m |
| 100–0 km/h L1 | 34.17 m | 28.53 m |
| Reverse after 3 s | 55 km/h | 65 km/h |
| Reverse after 1 s | 33.2 km/h | 54.7 km/h |
| R2 + L2 from rest | 0 km/h | 0 km/h |
| L1 + R2, 120 ticks | No burnout | 120/120; 0 km/h, ~7350 RPM |
| Natural/NOS caps | 220/300 | 220/300 |
| Drift + NOS, 8 cars | 792/792 ticks | 792/792 ticks |

Actual normal-map X+R1 combination and jump/flight/landing sequences complete. Mock encoder test captured 240 input samples and 240 physics ticks, stopped, and generated a two-entry ZIP; archive CRC validation passed. Real-browser capture needs live smoke test; physical DS4 feel and recording performance on the user's iGPU are not certified by mocks. No new third-party code/assets or dependencies. Rollback baseline 434e054c50cc0d0cbf40c509943038c0fb0e2c56.

## NOS Lens R3
Removed the synthetic speed-line overlay, including the recorder compositing hook. Replaced it with an edge-weighted four-tap scene-space blur and mild normalized barrel/fisheye distortion: subtle blur ramps toward each vehicle's natural top speed, NOS gradually adds more exposure blur and lens warp through 300 km/h, then both effects ease out on release. No geometry overlay, camera movement change, HUD blur, physics, control mapping, score or haptic change. Motion blur toggle, reduced-motion preference, and low-FPS performance guard are retained. Low graphics mode scales the effect; dual-screen and overhead fallback skip the post-process.

QA: vertex and fragment shaders compiled and linked on GLES2 Mesa llvmpipe, and framebuffer rendering verified at zero, natural-cap and NOS-cap settings; center is materially clearer than periphery. Test input was a sampled user-provided frame, not live WebGL hardware certification. JS parsing passed; drive, fixed physics update and controller processing sections byte-identical. Actual Intel HD 520 motion blur performance and perceived effect strength require the user's playtest. Rollback target: b1b8fbd7904a48f1fed3e55781f78335320634e5.

## NOS Lens R4

User reported R3 removed lines but motion blur and fisheye were not visible. R4 targets a 0.065 natural-cap exposure (2.32× R3), 0.160 NOS-cap exposure (2.86×), and 0.150 normalized lens parameter (3.57×), with a protected central car region and no synthetic lines. Low FPS/low adaptive resolution now select a cheaper three-tap shader path instead of disabling the effect; normal quality uses five taps. The optional `?stats` HUD reports actual effect state including settings, reduced motion and WebGL fallback. Explicit motion-blur off and reduced-motion preferences still take precedence. Framebuffer post-process explicitly isolates mesh attributes and checks stale GL errors before allocation. Recorder's version label now identifies R4. No changes to world, physics, camera orientation, inputs or HUD compositing.

QA: JS parser, integrated JSDOM mock-WebGL boot / actual scene draw calls at 23 FPS, stale-error/attribute isolation, 220/300 km/h ramp, low-FPS hysteresis and accessibility checks all passed. GLES2 Mesa llvmpipe compiled and rendered exact shader using a default-framebuffer copy, including normal and economy paths. Sampled user frame showed ~60% changed pixels at NOS, protected car-center mean delta <1/255. Actual browser 3D hardware verification remains pending; rollback R3 0508d7c00895194f0b6b924ce233def86e490d0b.

## NOS Lens R5

R4 user-supplied recording/log confirmed no visible blur or lens distortion at 300 km/h with WebGL/high and a median 60.06 FPS over 441 boosted high-speed ticks. R5 replaces the default-framebuffer copy with a directly rendered RGBA + depth16 framebuffer and samples that attachment for the post-process; preserves normal render when inactive and uses the existing copy fallback for AA or incomplete FBO. Explicit Motion blur & NOS lens choices are Off, On, Follow system; fresh installations follow system, explicit On is honored regardless of OS preference, and optional `?lens=on&stats` opts in for that session. Existing settings Off and reduced-motion Follow system remain respected. Diagnostic HUD now appears during driving (not only pause); capture includes setting and reduced-motion status plus actual shader path, draw count, blur and lens amounts per tick. No physics, controls, camera follow, world, or scoring changes. Rollback R4 004e5cdd6e28c7bf9bdda695148cc1b794060f83.

Validation: JS syntax, integrated mock-WebGL boot with explicit On and system reduced motion, direct framebuffer draw, Follow system disable, Mesa GLES2 actual RGBA/depth framebuffer completeness and shader rendering on the user's 300 km/h frame. User device verification still required; no claim of GPU or visual acceptance before actual playtest.

## NOS Lens R6

R5 user confirmed visible but excessive blur and weak perceived fisheye. A new real DS4 Moon Hunter recording provided 1,169 ticks at median 60.06 FPS: direct framebuffer path active, motion blur 0.065 at 220 km/h and 0.160 at sustained 300 km/h, lens 0.150; settings On and reduced-motion false. R6 independently tunes blur and lens. Blur now uses measured change in actual horizontal velocity and a smoothly rising NOS envelope, not just speed/boost flag: natural cap 0.035, sustained NOS cap 0.090, short acceleration surge ~0.110, decay faster when braking. Suppress translation-induced star streaks above computed camera horizon. Fisheye uses a continuous radially symmetric barrel distortion (no local car-mask kink) with 0.225 maximum, independent blur protection and about 6 degrees extra chase FOV at boosted top speed; existing manual aim FOV remains unchanged. Camera position, DS4 mappings, vehicle physics, scoring and HUD remain unchanged. Log appends acceleration and rendered FOV. 

QA: 2,014 matched fixed-step real-game ticks through virtual standard DS4 Gamepad API in two normal-map Moon Hunters control sequences, no physics/health/score/position differences. Both reached 300 km/h; tested natural acceleration, boost surge, X release, braking, reverse input, R1+X drifting, countersteer, jump/flight/landing. Real user telemetry replay predicts max blur 0.110 during acceleration, 0.090 sustained, 0.035 natural. Mesa GLES2 actual shader compile/link and rendering on user-provided frame and calibration grid; tested normal and economy paths and lens-only warp. No physical DS4 or Intel HD 520 testing available. Rollback R5 6b1a50e2cc1074740a836da990c1499720ea2b8d.

Projected scene HUD labels use the inverse barrel map, and noncentral mouse aim uses the matching source-ray transform. Center DS4 aim ray is unchanged; forward/inverse numerical round trip tested.

## Optical Effects R7
Research-backed per-pixel camera reprojection using actual rendered camera basis and a depth texture attached to the existing direct RGBA framebuffer (feature-tested WebGL 1 WEBGL_depth_texture). Stable real exposure 6.67ms natural and 12.5ms NOS, bounded 14/32px at 603p, short acceleration surge and smoother release. Sample along depth-derived pixel motion, use depth-aware rejection and mask sky/player; no synthetic speed lines. On unsupported depth/AA, explicitly labeled conservative ground-plane fallback uses camera motion, not the old radial smear. Actual angular rectilinear/equidistant blend calibrated to 65% at NOS cap, 10° boost widening in both manual and chase camera modes; projected labels and noncentral mouse rays use matching mapping. Existing physics, DS4 mapping, follow position/aim center, modes, world, HUD and scoring unchanged. Diagnostics report exposure ms, lens blend, cap pixels, path, and history validity.

Source research: original implementation of mathematical concepts from NVIDIA GPU Gems 3 Ch. 27, Blender Cycles equidistant projection, OpenCV fisheye calibration, Bauxitedev/godot-motion-blur (MIT), keijiro/KinoMotion (MIT), abdallahabusidu/motion-blur-in-webgl- (MIT), ycw/three-lens-distortion (MIT). No third-party source code copied or dependency added. See R7 research spec delivered separately for exact revisions. 

QA: syntax pass, identical 2,014 matched virtual DS4 gameplay ticks in two Moon Hunters routes with actual input mapping (including manual right stick NOS), both mock depth and fallback paths. Mesa GLES2 exact shader compilation, depth texture framebuffer complete, rendered near-vs-far motion and protected car (near mean channel difference 20.54, far 6.34, mask 0.00), angular and fallback passes. Actual target laptop still requires user testing. Rollback: R6 2b8470be8ee3209128e7bc0191a0246e363c2f11.
