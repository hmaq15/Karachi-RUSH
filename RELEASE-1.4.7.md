# Karachi RUSH 1.4.7

[Play](https://hmaq15.github.io/Karachi-RUSH/index.html?v=1.4.7) · [Baseline](https://github.com/hmaq15/Karachi-RUSH/tree/stable-1.4.6)

## First drive
Try Practice. Hold throttle down the coast, steer into a bend and feather R1 or W. Ease off the handbrake and countersteer to recover. Drift chains reward movement through the city, transitions and near misses. Land upright to bank a trick. Tap Cross to jump, hold for at least 110 ms to boost and release to cut thrust. Aim the nose up before boosting. The new arcade gravity is 17.5 m/s². Steering uses a two-axle slip model, load transfer, a rear traction limit, six automatic gears, surface resistance and assisted recovery. Wheel travel approximates suspension using compression, pitch and roll. Ground materials away from roads use approximate zones, including a procedural grass/dirt split. There is no new geographic survey.

## Pickups
1,200 shared sites with 120 per type. Each set of ten along the first coastal stretch contains every category. Main roads 360, residential 240, commercial 180, lanes 120, rooftops 180 and ramp approaches in the air 120. Categories are map-based approximations. Rooftop icons have a chevron, the car arrow is 50% larger. Nearby markers are capped at 14.

|Item|Effect|
|---|---|
|Joint|+20 HP|
|Bag|+50 NOS|
|Bottle|+30 repair|
|Flight|30s enhanced boost|
|Shrooms|20s double stunt points|
|Grip|15s increased grip|
|Shield|12s impact damage protection|
|Overdrive|10s increased acceleration within traction and speed limits|
|Super jump|15s +50% jump impulse|
|Magnet|20s local collection with obstruction checks|

The first three are instant and return after 22 seconds. The other seven respawn after 35 seconds. Store three per player. Full slots leave new abilities on the road. Activating a duplicate resets that effect's timer. Flight and super jump are excluded from ground races.

## Controls
Pair pads in Windows. Open Local 1v1 and press Cross in order. R2/L2 drive and reverse. L1 brakes, R1 slides or rolls. Cross jumps or boosts. Circle uses, Square cycles, Triangle recovers. L3 talks when stopped by an NPC, otherwise honks. R3 changes camera. Right stick looks, left stick steers or pitches and yaws. Share changes damping. Options pauses. D-pad up opens the map, down looks back. With Flight active and boost held in the air, R2/L2 change altitude, L1 hovers and D-pad sides strafe.

Keyboard uses arrows, A jump, W drift, Space boost, Q use, Tab cycle, E talk, I/K pitch, U/J powered lift, H hover, Y/L strafe, F damping, C camera, V rear, R reset, B map, M sound, Escape pause. For two players sharing keys, P1 uses Enter for hover and 6 for damping. P2 uses TFGH to drive, D jump, S slide, Shift boost, 7 use, 8 cycle, 9 talk, N/Z altitude, O/X pitch, B hover, 1/2 strafe, 3 damping, 4 reset and 5 camera. One pad plus keyboard uses the solo keyboard layout.

## Performance and QA
Start on Automatic. Run Setup / FPS separately for solo and split. Save offline downloads the single-file game. Open online once to refresh the site's offline cache. No new runtime packages.

Run node test147.js index.html gpu and node test147.js index.html canvas with @napi-rs/canvas installed. These are Node simulations with mocked WebGL and actual Canvas 2D drawing. They exercise the shipped script and virtual controllers, including split layouts, reconnect, gates, Tag, pickup validation, full slots, timers, rooftop respawn, magnet, flight release, inversion, cancellation, wave dash and 18,000 physics ticks with sampled rendering. Simulated dry straight 0–60 mph 2.65 s, braking approximately 23.5 m. Held jump durations at 14 / 17.5 / 20 m/s² were 2.13 / 1.70 / 1.48 seconds. Device FPS, long-session GPU memory, audio, real pads, vibration, physical traversal of every site and offline installation still require hardware testing.

## Reference review
Editorial suitability estimates for techniques, not benchmark results. Weights are gameplay 30%, efficiency 25%, implementation 15%, browser 15%, integration 10% and licensing clarity 5%. No third-party code or assets imported. Reviewed source where accessible and project documentation for screening. All implementations here are original.

- thompgt/slipstream 93, MIT. Axle load and combined-slip concepts from car.ts and tyre.ts.
- pmndrs/cannon-es 88, permissive. Contact and suspension principles, no raycast solver imported.
- dalzein/driftjs 90, MIT. Separation of heading and velocity, slip feedback.
- fecolinhares/super-kart-3djs 91, MIT. Inventory and respawn concepts from main.js and ItemBox.js.
- mourner/flatbush 89, ISC. Static spatial locality. A simple 64 m grid suits this map.
- Antonio-R1/engine-sound-generator 82, MIT. RPM-linked sound concept using existing Web Audio.
- ZealanL/RocketSim 91, MIT, and toji/gl-matrix 94, permissive. Retained earlier directional impulses and normalized rotations.
- mrdoob/three.js 90, MIT, and neogeek/gamepad.js 89, MIT. Retained viewport scissoring and independent input history.
- spacejack/carphysics2d 84 and SergeyMakeev/ArcadeCarPhysics 82, MIT. Background references only. Full implementation paths were not verified.
- sahilkoditkar/game-turbo-tour 81, documented MIT game code. Existing shared-world approach retained.
- samuelpmish/RLUtilities 73, native tooling and unresolved license. No integration.
- GoogleChrome/workbox 76 and microsoft/playwright 88. Existing native service worker retained. Playwright is for external testing only.
