# Karachi RUSH 1.7.0 · Aerial Evolution

Prepared locally for review. Production remains 1.6.9 until separately authorized to deploy.

## Gameplay

Legacy Coupe only, shared physics across Moon Hunters, Free Drive, Practice, Sea Trial, both Local 1v1 seats and Online Co-op. R1 remains glide in air and drift on ground. X tap and the locked unlimited air-jump/flip contract remain unchanged. Hold X + tap L1 with a directional stick for a powered flip, or hold L1 to use sideways stick as freestyle roll. Release L1 to return to directional flight or (if R1 is held) damped glide banking. R1 + X + L1 retains wings during deliberate freestyle; inverted lift reduces naturally. Special flight power-up retains its L1 brake. No new key mapping, camera/haptic overhaul, or other car retuning.

Sharper banked steering applies bounded lateral track correction perpendicular to horizontal velocity; no change to velocity magnitude or instantaneous heading reset, bank target stays about 42 degrees. Mid-speed airflow lift is modestly stronger. Descent flare has a sink-rate-aware approach distance, bounded upward deceleration (never adds upward velocity), and alignment/upright guards. Bad/late drops remain damaging. Speed cap 220/300km/h, NOS recharge, jump, drift exit and road physics retained.

## Performance and pause

- Cache consecutive WebGL mesh/attribute state and unchanged identity model uniforms; reuse scene view matrix.
- Shared bounded recently evicted GPU tile mesh cache: 12 MiB maximum, 48 entries, explicit deletion on eviction. Preserve existing mesh until replacement is built; time-budget upgrades/load work.
- Three lens sample tiers, pressure hysteresis; no lens intensity or camera redesign.
- Single Gamepad API poll per animation frame; immutable repeated raw recorder controller snapshots are reused, while full JSON format and frame/tick times remain. Explicit capture frame scheduling with 30 FPS fallback where requestFrame is unavailable. Sparse frame-time stage samples added for actual hardware testing.
- Pause overlay is labeled as a modal; focus Resume/Try Again on opening, keyboard Tab/arrow navigation stays in overlay; clear stale keys, fixed accumulator and held digital input edges on resume (both seats).
- Optional backward-compatible co-op sequence and velocity fields with stale visual snapshot rejection, shortest-arc orientation, bounded remote extrapolation and interpolation; continue existing reliable mission/combat events. No new networking provider/server or subscription. Network simulation and mock room callbacks tested; real external multiplayer not yet validated.

## Verification

Current canonical production URL: https://hmaq15.github.io/Karachi-RUSH/
Baseline commit dbc33603b5380f7bc9e0b998c8d8d971d4840392, baseline HTML SHA256 13384c3098d0688e80ba3d07bc5c28c193d917513f983ece9be252df40f55211.
Candidate HTML SHA256 ce51a7c934173f71e4a18198f826c4d643fa0fea571d54e2ae39296dce9750ff; blobs index f8636408a99bc0709764d0e2432631c359f9bee2, sw 71e270c0ec0aed98828f4f7f00262b027671b49e.

- JS parse checks.
- 134 matched ground driving/NOS/flight-lock cases and 18,608 ticks identical. 94 jump/glide cases, 67,965 ticks: 80 matched exactly; 14 targeted glide-involving cases changed.
- 48 extra aerial control cases, 17,316 ticks; 35 aerial fixtures and 29 edge fixtures. Full-stick 300km/h 180-degree turn 7.6s (1.6.9 only 78.4 degrees in eight seconds), visual bank peak 43.5 degrees, neutral recovery maintained. Powered L1 rolls and flips on all four directions; sustained thrust through powered flips; glide wings remain >99.9% deployed. At 220km/h, -55m/s descent initiated from 80m, approach pre-contact -53.9 to -35.1m/s (practice fixture). More severe landings remain unsafe.
- Five normal game modes or mode families plus all three local variants and ground-only optional race checked, both seats same handling. Standard jump apex 3.841m in every flight-enabled mode; ground-only race prohibits jump as intentional setting. Solo and split-screen pause tests verified fixed simulated time freezes and resumes, held X masked, focus navigation.
- 510 render-only matched human route samples with *mock WebGL CPU submission*, sequence and return path: p50 3.306→3.306ms, p95 13.555→12.757ms, p99 19.032→17.253ms, max 34.832→21.308ms. Matrix uploads 25,844→10,658, binds 26,638→23,627, pointers 77,022→68,031, tile uploads 284→270, 14 cache hits, peak parked GPUMem estimate 9,388,320 bytes. Triangle totals 27,004,050→26,973,264 (minor streaming timing differences). Human baseline 59.64 FPS and p99 25.3ms, 40 frames >33ms; actual HD520 performance on new build remains unverified. 26,109 of 36,344 raw controller snapshots in 1.6.9 human log were unchanged.
- Five simulated 30-second curved co-op motion traces at 300km/h, 10 snapshots/s, 50–100ms RTT plus ~25ms jitter and ~3% loss: step p99 8.33m baseline snap-to-position→2.29–2.63m, p95 position error 12.50→6.60–7.33m; wings preserved. Real transport/session not tested.
- Six normal input Moon Hunters runs: seed 42 won 11/11 moons, 5/5 rides, 55 HP, Rs 5,220, 10,360 raw event points, 131 shots, 128 direct, 20:52 simulated time. Independently replayed final candidate exact same end screen: CITY CLEAR, 21,080 score. Seed 12 and 169 each completed 5 rides/10 moons then failed; seeds 164, 627, 73 failed earlier. No manipulated state or forced enemy defeat, virtual DS4 controllers and read-only navigation. Not a physical-controller score.
- Provisional flying 9.6/10 and gliding 9.6/10; acceptance requires Hasan's device and feel validation.

## Source references

Original JavaScript changes; no third-party code, assets, engine or dependencies imported into game. Additional references inspected for 1.7.0 (source and licensing; W3C standard reference only):
- ArcadeJetFlightExample cde9e19254bc31c54ca1850ad49c25c456326a72 MIT; ArcadeSpaceFlightExample 30df3fe79a6bba45c31b74de92141fb8c6f45aa4 MIT; SimpleWings 1fac75e366fef30ba7a7099f006cb97beb0ff399 MIT; Vazgriz FlightSim part-1 274bf6547507fb3789ba5b296262dd9259f46b5f MIT (flight-only).
- regl 581f8071182a8127d37a0cd1d3b035d7e5fef074 MIT; Three.js 9f75186752b0f456519e854f49f326e368bfa956 MIT; Emscripten 3619a4ccc0caf429721179071c1f2c52c47e961c MIT/NCSA; MapLibre 2c721299ccadcf624cc6a305ac13518c9f148163 BSD; Figma webgl-profiler ec7a1482db9b63ad25e4d4523e1109e16f87505c MIT; SpectorJS 0e8d1fc6d127ed03c1dcc457858682e7de5115d7 MIT; Garrett Johnson threejs-sandbox 0a54d9683ca1eefaf0828ddda4a99a7b52c44320 MIT.
- Gamepads.js e48cd320f121cb90cf4144715dd35c2cdd79375b MIT; WebRTC samples 6bd116932df29815b39ebcbba3415366a6202662 BSD; W3C mediacapture-fromelement c69833453fa3acb26020b9285f8a7de9f6f7c3b7 standard reference.
- PeerJS v1.5.4 867b1f7d767b21677738b8bf10bd86bf6dc98919 MIT; geckos.io d069b53049782bcf75dcc10e6f0891fb2a907db9 BSD-3; snapshot-interpolation a171cefb626085bfff5241cbd60c8099bdd742bf BSD-3; Colyseus 1b972b075b7ba8711734f3dc26010385f7d74a8b and schema 82fffb5c48b0dcb3ec2613773fc822933c6d87b3 MIT; Lance fd9bc5dce93f59684acc0c862a3a7849b993f65a Apache-2.
Earlier six aerial repo references remain in 1.6.9 release notes.

Future graphics: no renderer migration now. After gameplay locks and device profiling, compare a small Three.js prototype against custom WebGL rendering at matched frame times and visuals.

Rollback (if eventually deployed): scoped revert to 1.6.9 commit above. No public deploy has been attempted.
