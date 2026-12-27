# Karachi RUSH 1.6.8 — Road & Glide

Roll back to 1.6.7 commit 4b29af20ec5fc3a133bb9524c24860e850c7956f (tree ff04c4dee88f8d7cc43f9e81620284ed76bde18e). Previous public index SHA256 fd9c3742682ef92adf1d513b20846c18eaeffc88273fff7096dfef9ad82a23c0. Final index SHA256 52ddc84dcae1c7472ea2ae6dd685c51e97cb5b526a44f8e9da61d0e5248c2ded. Canonical URL unchanged.

## Driving (Legacy Coupe)
- Ordinary dry-road forward driving only: progressive upper steering range, rate-limited chassis yaw acceleration, and gradual combined lateral/longitudinal grip while braking in corners. No control remap or added DS4 input latency. At 220 km/h 85% steer gives 30.42°/s vs 34.17 full (11% headroom, previous 5.6%); peak yaw reversal acceleration 508.2 → 332.3°/s². 40% and full-lock unchanged. Full reversal crosses zero at 0.10 vs 0.067s. Straight braking (100→0 28.53m, 220→0 127.29m), full acceleration, throttle and coasting fixtures unchanged.
- Overspeed fade protects NOS release. Pure 300km/h NOS steering fixtures exact match. Intentional R1 drift/NOS recovery and other seven cars preserved.

## Jump / glide
- Neutral X tap uses ballistic jump: 3.84m apex, 1.30s airborne in level fixtures even at 220 km/h; prior high-speed passive-lift jump reached 17.03m and 5.82s. Unlimited distinct air taps retained. X hold retains NOS classifier/timing and force.
- Buffered directional air taps retain meaningful stick direction sampled while held; all four simultaneous-stick-release flip fixtures now actually flip instead of jumping neutral. Original flip impulse and cancel preserved.
- Airborne R1 engages glide using same speed/alignment/bank lift formula and a short exponential blend. R1+left stick sideways retains original roll control, R1 on road remains drift. Releasing R1 smoothly removes lift; X-held NOS overrides glide. At 220km/h, 1.3s R1 hold extends jump to 2.78s, release lift reduces 10.89→3.39 m/s² in .10s and .21 at .30s. No need to remap Triangle weapon wheel. At zero speed glide produces no lift, as expected.
- Intentional jump touchdown uses actual forward projection and a brief energy-bounded landing recovery, no invented lateral momentum. In drift-jump at 220, prior landing 203.7→210.5km/h; new trajectory 257.7→256.4km/h between last airborne and first post-contact tick. No artificial speed gain.
- Original static low-poly folding wings: 36 triangles each, two extra draw calls only while visible. Deploy slide-and-unfold from under skirts with interpolated visual envelope, retract on R1 release, NOS override, or touchdown even holding R1. On touchdown wing state 1→0.587 first tick→0.024 after .10s→0 after .20s. No new collision hitbox, physical forces or assets. 2D fallback silhouette also drawn. Full wings span ~5.5m; original gunmetal/amber trim.
- Recorder appends four columns (glide mix, wing deployment, landing recovery, air flip) without changing earlier fields. No new libraries or third-party assets; steering ideas benchmarked against previously verified PhysX, Godot Easy, Randomation, Chrono and Jolt; no copied code.

## Release checks
- 134 matched driving scenarios (18,608 ticks/version); all final wing-only physics exact vs combined driving/jump/glide candidate. 94 jump/glide scenarios (67,965 ticks), incl. 92 matched and two explicit touchdown held-R1 tests; all matched trajectories exactly between prior combined candidate and final cosmetic wing code. Six normal-map Moon Hunters targeted sequences (3,403 ticks) identical before/after wings. Other seven fleet jump paths and ordinary driving/NOS regressions unchanged. All finite.
- Actual overhead renderer drew retracted, intermediate and fully extended silhouettes in a local 220 km/h fixture. Measured wing state smooth, no stale wing after ground. Actual WebGL mesh construction uses 72 original triangles total, original shader, static buffers; only two additional draw submissions when active. Real GPU/DS4 feel and HD520 performance are not verified by software fallback.
- Full normal-game adaptive virtual DS4 route-planner runs have no direct modifications, teleport or score changes. See final run results below; failures count, not player grades. Actual physical approval and 9.5+ subjective scores remain open.

| Test | Sim seconds | Rides | Moons | HP | Direct / shots |
|---|---:|---:|---:|---:|---:|
| game-627 | 1174.4 | 3/5 | 2/11 | 0 | 21/21 |
| game-42 | 150.5 | 1/5 | 2/11 | 0 | 15/15 |
| game-164 | 1019.9 | 5/5 | 3/11 | 0 | 27/27 |
| game-safe-627 | 1174.4 | 3/5 | 2/11 | 0 | 21/21 |
| game-safe-164 | 2339.8 | 5/5 | 8/11 | 0 | 77/77 |
| game-escape-164 | 2806.5 | 5/5 | 11/11 | 58 | 134/136 |

Final adaptive run seed164 (legitimate jump/boost escape controls when stuck) won 11/11 Moons and 5/5 rides with 58 HP, Rs 4,394, raw points 9,422 at 46:46.5 simulated time. Fresh actual game source, virtual standard Gamepad API at 60Hz, 2D fallback. Not an assertion of physical hardware feel; max normal game speed around 221.5km/h, 300 validated in targeted NOS fixtures.
