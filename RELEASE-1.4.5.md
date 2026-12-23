# Karachi RUSH 1.4.5
Play at https://hmaq15.github.io/Karachi-RUSH/?v=1.4.5

## First drive
Choose Automatic graphics. Under Setup / FPS, run the 20-second test separately for solo and split. The test samples frame times during scripted motion through four districts and synthetic impacts. Compare p95 frame time and the slowest 1% of frames. 2D fallback numbers cannot predict 3D performance. Anti-alias changes need a reload. If graphics are unstable, restart with ?quality=low.

Save offline downloads a single self-contained HTML file. Open it in Chrome. For installation on supported browsers, visit online first and allow the service worker to finish caching. Site settings and local file settings can differ. No game server or third-party scripts.

## Coupe
120 mph cruise limit, 175 with NOS. New sculpted body, brake lights, stronger chassis, steering and slide recovery, improved wind and engine audio. A full held keyboard jump reached about 17 m in simulation. The original Karachi roads, pickups, fares, ramps and pursuit remain. Practice skips fares and damage. Try the canopy 100 m down the starting road. Hold drift while climbing against a building or approaching the underside of the canopy, then jump away. These are arcade surface assists. The canopy is a practice zone, not solid geometry from above.

## Controls
- Arrows drive. W slides. A jumps repeatedly. Tap A with direction in air to flip. Press against a flip to cancel. Dodge just before touchdown for a wave dash. Space boosts. U/J lift or descend, Y/L strafe, I/K pitch, W + steer rolls. H brakes into hover. F toggles freestyle. Release the lift controls in assisted flight to hold height. R resets. C camera, V look back, B map, M mute, E interact, Esc pause.
- Pair controllers in Windows first. Use Connect Controller to configure profiles and inspect sticks. In Local 1v1 press cross on each controller in order. Select a seat to release it. A lone keyboard uses P1 controls when paired with one pad.
- R2/L2 throttle and reverse. L1 brake or hover. R1 drift or roll. Tap cross under 180 ms to jump, hold for NOS. Circle jumps or climbs. Square interacts or descends. Triangle recovers or levels. Left stick steers or pitches and yaws, right stick looks. L3 horn, R3 camera, Share flight assist, Options pause. D-pad up map, down rear view, left/right sound and camera reset on ground or strafe in flight. Remap strafe in the controller panel. Two-keyboard layout is in Local 1v1.
- Street Race uses ordered checkpoint radii, including aerial shortcuts if enabled. Tag awards the win to the player with less hunter time. Free Roam offers damage, collisions and Moon pursuit. Use pause to restart or return to the menu.

## Engineering notes
No additional runtime libraries or imported game assets. Editorial suitability for technique reuse, out of 100, based on handling fit (30), browser and hardware fit (25), source clarity (20), integration cost (15) and license clarity (10). These are judgments, not measured performance. Only 80+ references informed implementation. No external code copied.

|Reference|Fit|Decision|
|---|---:|---|
|ZealanL/RocketSim|86|MIT. Compare independent boost, jump impulse and dodge state. Keep custom gravity and unlimited jumps.|
|pmndrs/cannon-es|87|Permissive. Local velocity and lateral friction concepts, no full raycast solver.|
|toji/gl-matrix|95|Permissive. Normalized quaternion composition and local axes.|
|mrdoob/three.js|93|MIT. Per-view scissor and viewport in one graphics context.|
|neogeek/gamepad.js|85|MIT. Poll native inputs with independent button histories.|
|sahilkoditkar/game-turbo-tour|84|MIT per README. Shared world, two views, normal impulses.|
|samuelpmish/RLUtilities|76|Native tooling and fixed dodge timing. License unresolved in this review.|
|dimforge/rapier|77|Apache. Existing collision grid and swept substeps avoid a second solver.|
|JSBSim-Team/jsbsim|60|Aircraft simulation overhead. No code reuse or license reliance.|
|dalzein/driftjs|71|MIT. 2D only.|
|MrShaaba/apex-overdrive|78|MIT. Circuit racing scope overlaps existing reference.|
|jonnyleigh/flight-simulator|61|Aircraft control mismatch. No license reliance.|

## Validation
Node simulation with real Canvas 2D and mocked WebGL calls covered route, chase delay, recovery, top speed, two virtual pads, disconnect and rejoin, jump chains, hover, inversion, head-on impact, race gates and tag transfer. Checked numeric graphics inputs on a split-screen route. Cache fallback tested with simulated offline requests. Actual shader output, long-session memory, Bluetooth, vibration, audio balance, installation and hardware FPS require device validation. No guaranteed frame rate. Rollback branch is stable-1.3.8.
