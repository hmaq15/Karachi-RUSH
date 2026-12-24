# Karachi RUSH 1.5.0 · Moon Hunters

[Play](https://hmaq15.github.io/Karachi-RUSH/index.html?v=1.5.0) · [Rollback source](https://github.com/hmaq15/Karachi-RUSH/tree/stable-1.4.8)

Select **Moon Hunters**. Your first movement starts a five-second grace period. Brake inside the green markers. Each passenger gets a separate deadline. After five successful fares, green navigation tracks the nearest surviving enemy. Finish all eleven and keep the car operational. If you eliminate them first, finish the fares. A missed deadline ends the run.

## Controls

| Action | DualShock 4 default | Keyboard / mouse |
|---|---|---|
| Drive, brake, reverse | R2, L1, L2 | Up, Down |
| Steer / aim | Left stick / right stick | Left and Right / mouse |
| Jump or dodge | Tap Cross | A |
| Boost | Hold Cross, release to cut | Space |
| Slide | R1 | W |
| Fire | L3 | Left click or Z |
| Toggle aim assist / lock | R3 | Right click |
| Use / cycle | Circle / Square | Q / Tab |
| Full map / rear view | Up / Down on D-pad | B / V |
| Talk or horn / change camera | Share + L3 / Share + R3 | E / C |
| Damping | Share | F |
| Recover / level | Triangle | R |
| Pause | Options | Esc |

Use **Setup / FPS** to enable assisted fire or change engine, combat and music levels. Use **Connect Controller** to remap and adjust the Cross tap window from 140 to 320 ms. Default 200 ms. A tap followed by a hold jumps then boosts. Use the rear view to engage enemies behind the car. Aim assistance selects visible targets in a cone. Turning it off narrows target tolerance. An entire controller press between browser polls cannot be recovered. Keyboard taps are buffered until a physics step.

## Arsenal and campaign

Viper is always available in the campaign. Its unlimited semi-auto fire returns on upgrade expiry. Drive through the first orange-gold upgrade on the coastal road for Havoc. A gun pickup replaces or refreshes your upgrade independently of the three power slots.

| Gun | Seconds | Behaviour |
|---|---:|---|
| Havoc | 30 | Automatic pulse fire |
| Scatter | 30 | Close spread and damage falloff |
| Eclipse | 20 | Rapid beam |
| Thunder | 25 | Heavy precision shot |
| Cyclone | 20 | Accelerating fire rate |
| Arc | 20 | Chains between visible targets |

Store Hunter, EMP, Nova, Reflect, Gravity Well, Decoy, Inferno, Freeze, Time Warp, Barrage, Overclock and Minefield. Hunter and Barrage preserve the slot without a clear target. Time Warp slows enemies and hostile fire while the fare clock keeps running. The campaign adds 240 sites to the previous 1,200. Other modes retain their original pickup pool.

Four Stalkers, two Interceptors, two Phantoms, a Juggernaut and Artillery patrol separate areas. Blood Moon activates after ten kills. There are two engagement slots initially, three after five eliminations. Incoming fire is telegraphed. Use jumps, shields, rams, boost and countermeasures. Personal score and longest run are stored in the browser.

## Engineering notes

No external game engine or third-party game assets shipped. Original JS, local geometry, embedded original generated audio, the existing road graph and its existing OSM attribution remain in one HTML file. The soundtrack uses a loop whose volume follows threat distance. Short cues are slices from one effects recording. Combat visuals include projected tracer effects, class-coloured crests, health bars, weapon models and 2D fallback symbols. Direct fire uses visibility and angular hit tests. Missiles and enemy shots use substeps. Pools cap combat effects at 110. Patrol updates slow down at distance.

The following are engineering judgments for each intended role, not published benchmarks. Columns are weighted points for relevance /30, performance /25, implementation /20, browser /15 and license plus maintenance /10. References under 80 were excluded from integration. No upstream implementation was copied or linked into the game.

| Reference | Points | Role |
|---|---|---|
| [Yuka](https://github.com/Mugen87/yuka) MIT | 29/23/18/15/9 = 94 | Pursuit lead from distance and combined speed, separation, obstacle steering |
| [DIVE](https://github.com/Mugen87/dive) MIT | 28/21/17/15/8 = 89 | Separate equipped weapon, shot cadence, range and spread |
| [RocketSim](https://github.com/ZealanL/RocketSim) MIT | 29/21/19/5/9 = 83 | Vehicle state and jump timing reference. Existing 1.4.7 physics retained |
| [SuperTuxKart](https://github.com/supertuxkart/stk-code) GPL | 30/19/19/7/6 = 81 | Concept review only for inventory, projectiles and target pursuit |
| [Three.js](https://github.com/mrdoob/three.js) MIT | 24/19/19/15/9 = 86 | FPS example review for collision steps. Existing WebGL retained |
| [OGL](https://github.com/oframe/ogl) Unlicense | 21/23/17/15/9 = 85 | Rendering and culling review. Existing renderer retained |
| [Maath](https://github.com/pmndrs/math) MIT | 15/20/15/15/8 = 73 | Excluded. Existing smoothing already available |
| [Playwright](https://github.com/microsoft/playwright) Apache 2.0 | 28/23/19/15/10 = 95 | Browser QA only. Workspace Chromium executable missing |

## Reproduction

With Node and @napi-rs/canvas available, run the following in the repository.

    node jump150.js index.html
    node test150.js index.html
    node test150.js index.html gpu
    node test147.js index.html
    node test147.js index.html gpu

Virtual pad tests cover 180/200/220 ms at 20/30/60 input samples per second. Tests include all weapons, twelve power activations, five fares, both win orders, damage, defeat, timeouts, controller reconnect, two seats, drift, jump, air control and race. Two 300-second simulated combat runs sampled roughly 74–76 MB peak JS heap. These use a native canvas harness and mocked WebGL with intermittent draws. They do not measure actual GPU frame rate, prove leak freedom or validate a physical controller. Hardware, audio balance, long live runs, real offline installation and local Bluetooth remain field checks.
