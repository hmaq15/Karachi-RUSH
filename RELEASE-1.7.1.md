# Karachi RUSH 1.7.1 — Aerial Precision & Performance

Local candidate; user deploy confirmation pending. Baseline live commit `a8bc08f7f1c277d072eb885e8e48b85cd86d1979` (1.7.0); HTML SHA-256 `5061f40df0dd7100ff8fa3c8984c2f6a8e0ee52a3e23b982002fe0c86d5c5b91`, git blob `c30ff1b89d82adda44eb68e4df23079aa6ff51d9`; service worker blob `75dccd2abbf15d586198478f2f54d660044e4773`.

## Changes
- Legacy Coupe directional L1 tap flip/hold freestyle, independent of X/NOS. Neutral airbrake, ground brake, special powered flight power-up and X directional-jump impulses retained. Intentionally keep wings deployed R1 through any L1 freestyle flip; lift depends on orientation, no new impulse.
- Full-stick-aerial high-speed steering increase, sharper bank reversals; low/medium input unchanged. 300 km/h half-turn 7.6→6.35 seconds.
- Incremental district mesh generators with deterministic per-job PRNG state restoration; terrain rows, roads, buildings and props yielded separately; GPU buffer upload across bounded chunks. Existing visible mesh retained until exact replacement; predicted ahead low-detail prefetch restricted to spare budgets. Same map, no asset reduction. Shared CPU scratch buffer, bounded GPU parked cache; memoized immutable colors.
- Static minimap road Path2D cache, two bounded region entries, unchanged moving markers/route and feature-detected original fallback. At most two-frame deferred noncritical minimap redraw when frame CPU budget is exhausted. Six visual fixture comparisons nearly byte-identical (mean RGB difference <=0.0031).
- Original route algorithm retained after alternative stamp benchmark had mixed results. Eight-query exact static nearest-road cache, bounded distant secondary AI replanning by <=50ms on simultaneous requests; initial/urgent routes not delayed. More detailed recorder timing distinguishes fixed steps, recorder, route processing, mesh operations and cached map hits.
- PeerJS already deployed transport retained; lower snapshot send queue ceiling including wrapper queue; preserve hit accumulator when send blocked/fails, fresh state on drain. No paid service.

## Verification
- Syntax checked and 134 driving scenarios (18,608 ticks) exact against 1.7.0; 70 aerial/control fixtures (20,413 ticks), all eight directional no-NOS flip and eight roll cases pass, neutral L1 exact, other fleet chord outputs unchanged.
- 400 actual city coordinate pairs yielded exactly same nearest-road/route outputs. 80 complete low/high detail binary mesh hashes exact across 40 diverse tiles; no RNG leak. Nine game-mode/seat tests (ground-only mode still restricts jump) and existing pause tests passed.
- Integrated Moon Hunters normal virtual DS4 inputs: seed 42 5/5 rides and 11/11 moons, 60 HP, Rs 4,393, 21,218 score, 128/133 direct hits, 19:03 simulation. Exact independent replay of final candidate confirmed `CITY CLEAR`. Two other seeds failed earlier (one fare each), retained in QA output.
- CPU-only render submission mock, 1,559 matched post-warmup actual recorded positions at 60Hz: CPU max 15.96→10.81ms, p99 8.02→8.27ms; tile max 9.50→3.42ms, p99 4.25→2.39ms; HUD map p99 7.61→7.96ms; prefetch 37 tiles; visible tile availability 99.878%, total triangle count 50245482/50302412. Worst frame improves, aggregate p99 essentially flat/slightly worse; actual target device hardware not measured.
- Five 30-second simulated 300 km/h multiplayer curved paths under 50–150ms RTT, jitter ±25ms and 5% lost snapshots: remote step p99 2.45–2.62m, baseline snap 8.33–16.66m; pending hits survive queue blocking/send failure; wings survive. Real online co-op and physical split-screen must be playtested.

## Acceptance limits
Flying/gliding provisional 9.6, not locked until Hasan's real DS4 signoff. Optimization baseline physical 9.2; 1.7.1 improvement is promising but cannot certify 9.5+ without three matched HD 520 playtests, real multiplayer, actual GPU timings and long-session memory checks. HUD map and route CPU peaks still require profiling; no unreal claims.

## Sources
Original project code and independently implemented changes; no external code/assets borrowed. See `source-ledger.json` for 27 pinned repositories/specification references and license observations. Spector license declared MIT in package metadata, Khronos spec reference only. No external dependency upgrade/migration.
