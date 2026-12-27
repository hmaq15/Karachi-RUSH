# 1.6.6 — Momentum & NOS (Legacy Coupe)
Canonical URL: https://hmaq15.github.io/Karachi-RUSH/
Rollback: `78870548afca8fb6111a9dec8d80ceea23ae4d82` (1.6.5 Handling Polish).
Candidate/production expected HTML SHA256: `4a0210a418e353db3e1506feac27c9e90d586efe56e946b7dce8297f982d20b2`.

## Mechanics
- Driving: continuous light-pedal/engine-braking blend above low speed; modest pressure progression through middle throttle band (no controller lag, no change to 100% accelerator or braking). Front-axle load influences steering only in ordinary grip, not drift. Critically damped visual chassis pitch driven by the same force-based acceleration as load transfer; physics pitch and flight quaternion remain unchanged.
- Drifting: leave normal R1 drift and lower-speed power-outs intact. Only a NOS-joining recovery on a high-speed residual slide is tightened with a smooth speed threshold, bounded lateral/yaw correction and the existing momentum/energy constraint.
- NOS: shared fixed-step, per-player applied-thrust and acceleration envelopes drive chase camera pullback, FOV/lens mix, peripheral depth-reprojected blur and existing synthesized turbine/flow gain. Natural 220 km/h effect unchanged, no speed lines, car mask and HUD preserved, center motion attenuated. Same 7/3 shader taps, one existing pass, no new render target, audio voice or dependency. Reduced-motion and blur settings respected. Other seven vehicle configurations and haptics unchanged.
- Existing R1+X, tap/hold distinction, 220/300 km/h, 65 reverse, 8s full standard NOS, 5s recharge, L2/R2 cancellation, L1+R2 burnout, UI, map, flight solver, co-op and economy preserved. Recorder appends feedback, kick, road thrust and longitudinal load columns without reordering earlier data.

## Source research
Original small changes, no third-party code/assets imported. Read pinned code and licenses from:
- [Project Chrono TMeasy](https://github.com/projectchrono/chrono/blob/5bb9ea6e2ed97a4bbc2ae3ee921e10031e8c9aa4/src/chrono_vehicle/wheeled_vehicle/tire/ChTMeasyTire.cpp) (BSD-style), combined slip and normal load.
- [js-car](https://github.com/oseiskar/js-car/blob/5b9afbc5ec594c3a962845ba43193fcbc542d0e4/physics/car.js) (MIT), separate axle force caps.
- [Tork](https://github.com/adrenak/tork/tree/17ae6323c00732e1dcb2b8ebb4ec166f24146833) (MIT), throttle, braking, suspension loads.
- [Harmonica](https://github.com/charmbracelet/harmonica/blob/0ff76e405449b47bd60f1df4820d880081692d3c/spring.go) (MIT), time-correct critical damping.
- [Raycast vehicle](https://github.com/icurtis1/raycast-vehicle/blob/f9d2457e94c18f71a8eca5884c68d943b6f1e9e5/src/main.js) (MIT), boost camera dolly and FOV envelope.
- [Godot Motion Blur](https://github.com/Bauxitedev/godot-motion-blur/tree/e1b5abca76b761d117776ff4433d03401eed4f2e), [KinoMotion](https://github.com/keijiro/KinoMotion/blob/35d5d5179e60703d1db5eac967715f5ea416e387/Assets/Kino/Motion/Shader/Reconstruction.cginc), [Three Lens Distortion](https://github.com/ycw/three-lens-distortion/blob/2260f1ac53cde626c11c625eccfbed2af07e1f66/src/LensDistortionShader.js) (MIT), depth-aware reprojected blur and radial projection.
- [Engine Sound Synth](https://github.com/rawcommit-dev/engine-sound-synth/tree/b246ec1795f679ecf3c24466ff1227bf12ea100a) (MIT), load-linked synthesis. No samples or music added.
- Racer2D / Engine_Sim not used (license not verified). SenaTaka repo unavailable.

## Verification
58 matched virtual standard Gamepad API DS4 scenarios; 14,920 fixed steps per version. Three normal-map routes, remainder explicitly isolated fixtures. All core acceleration/braking/reverse/burnout/boost contracts preserved: 0–60 1.35s, 0–100 2.37s, 60–0 10.38m, 100–0 28.53m. 220/300 caps, 480 active ticks (8.0s), 300 recharge ticks (5.0s) ground and airborne. Other seven fleet cars' sampled physical trajectories numerically identical. Low speed and 160 km/h boosted drift exit unchanged under same input; 220 with 0.23s delay settle 0.967→0.900s, peak sideways correction 52.8→62.4 m/s², still ~43% lower than 1.6.4's 108.9. Four high-speed exit delays improved 1.033/1.000/.967/.933s → .933/.917/.900/.883s; intentional R1-only unchanged until ordinary driving resumes.
- At sustained 300, intended exposure 12.5→14.0ms and lens 65%→70.3%; 220 no NOS remains 6.67ms. Exact baseline and candidate GLES2 shaders compiled/linked and ran on Mesa llvmpipe with complete depth FBO; synthetic checker test peripheral motion delta 76.74→81.61, center 45.77→44.96 and masked player 0; eco path tested. Same sampling cost; test pattern and software GPU are not user hardware proof.
- Exact soundTick target capture with representative 180km/h,RPM5200,70% throttle, simulated boost envelope: normal / active / decay whistle gain .0063/.0541/.0162, flow .100/.316/.1455, master mute 0. All bounded/finite. Actual audible quality and HD520 frame pacing need user validation.
- Five fresh normal Moon Hunters virtual DS4 sessions (headless fixed step, read-only navigation, genuine standard gamepad inputs, no state manipulation): seed164 **5 rides/11 moons** 48HP 26:39, seed42 **5/11** 68HP 21:55, seed166 5/10 disabled, seed627 2/2 disabled, seed73 5/9 timed stop at 30 min. Boost/drift/air transitions exercised. The final shader-only centre attenuation was separately rendered and does not alter gameplay.
- Provisional grades from objective tests and virtual play; real hardware controller and subjective feedback still require Hasan's approval. No claim of physical DS4 use.
