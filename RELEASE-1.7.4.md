# Karachi RUSH 1.7.4 · Skill-Based Combat & Phase 8 Practice Range
Base: 1.7.3, 7dca1c1e0d814074d1eb6d33451c3cb6b3ddda23. Scope: shooting play feel and opt-in practice only.

## Changes
- Manual: no assistance. Light and Medium: bounded friction only when the player moves toward a nearby visible fictional Moon; neutral stick never rotates or tracks a target. Full-stick authority preserved. Strong: narrow optional single-shot snap on a new R3 press, at most 100 ms; releases immediately on firing, override, invalidity or release. No continued lock in a held burst.
- Actual hit confirmation is differentiated from misses and Moon takedowns via lightweight reticle rings and short original synthesized confirmation audio. Existing damage, fire rates, turret pose, tracer origin, camera paths and enemy difficulty unchanged.
- Moon Hunters only, opt-in Phase 8 practice range: click the HUD's Phase 8 practice range button to set a waypoint; four original dartboard-style virtual targets (static, precision, moving, elevated). Five rings, bullseyes, misses, ground/air/glide results, mean normalized radial error, per-target hits, 15-second moving-board tracking, switch intervals and bounded recent shot history. Reset and JSON save. Separate practice results, no mission rewards. Moon attacks and fare timers continue; leave practice to resume normal shooting stats. Not available in online co-op.
- Existing controller mappings, modes, enemy behavior, map bounds, vehicle physics, economy and graphics renderer retained. Five appended telemetry fields for shot assistance/cue and practice counts.

## Evidence
- 212 locked regression fixtures / 43,131 ticks and 759 haptic events byte-match 1.7.3 baseline.
- 96 friction configurations (manual/off, neutral, hard-stick, occluded never alter direction); 120 Medium held-fire ticks zero lock, Strong one-shot snap consumes lock and never reacquires in 80 held ticks. Deliberate repress works; override clears.
- 25 range contact fixtures: 20 ring hits (4 bullseyes), 4 outside, 1 obstructed miss; no mission score / rides / Moon count / shots changed. Tracking fixture 75/150 samples on board = 50%. Reset verified. Real WebGL browser boot, HUD activation, tracking, reset and JSON download pass; software GPU, not HD 520 hardware certification.
- Two automated Medium DS4-style attempts (same normal game input rules) timed out after 3/5 fares, 2/11 Moons, 21/29 hits and 4/5 fares, 3/11 Moons, 27/54 hits. They are not wins; reduced automation accuracy is expected but not proof of fun. Physical DS4 feel, actual final hardware performance and multiplayer stress remain open. Shooting is not locked.
- No external packages or assets added to production. References studied: Godot TPS, LittleJS, controller response demo, GDQuest Juicy Attack, Yuka (state-machine concept only; no encounter changes), Range OS, AimForge, LeadstarlingX Aim Trainer, Controller Aim Trainer, Browser Aim Trainer. License/pinned-source ledger retained in QA workspace; unlicensed sources reference-only.

## Design evidence
Rockstar's four targeting modes: https://www.rockstargames.com/newswire/article/25o2411812oa29/rockstar-game-tips-playing-with-perspective-in-gtav
Overwatch's input friction/ease-in settings: https://news.blizzard.com/en-us/article/24252008/weekly-recall-thanks-for-the-aim-assist
Aimlabs separates tapping, tracking and switching: https://aimlabs.com/articles/aimlabs/the-aimlabs-official-benchmarks-first-season-is-now-live/
Koepp et al. (1998), PET evidence of dopamine during a goal-directed video game: https://doi.org/10.1038/30498 . Not GTA V-specific and not a measurement of RUSH engagement. Ryan, Rigby & Przybylski (2006), competence/autonomy and future-play preference: https://doi.org/10.1007/s11031-006-9051-8 . Benchmark earned competence and player control, not artificially perfect accuracy or compulsive play.
