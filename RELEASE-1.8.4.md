# Karachi RUSH 1.8.4 — Urban Fidelity
Release 1.8.4:474406d21e9b9904, Jan 2, 2027. Promoted the tested cumulative offline build with the owner's explicit decision to release now and defer remaining verification and improvements. The canonical game URL is unchanged. Prior 1.8.3 compressed game and isolated preview are retained; rollback target main commit 75f032eeec8dcc60da2a27366d7de762cd0d0c7f (restore prior root loader and service worker).

## Included
- Source-informed 1.8.4 road/footpath, frontage, landmark, traffic-signal, greenery, city light, flicker, parking, signage and terrain fixes. Numerous details remain provisional; not a claim of surveyed accuracy.
- Latest merged visual pass: Nueplex wall lettering, atrium, glazing and LOD correction; 3,217 street-sign orientation/pole corrections and B1/B2 garage signage; improved light bounds.
- Ittehad Commercial: 39 ordinary 40-ft planned road corridors modeled at 9.192 m pavement plus two 1.5 m footpaths; 100 local footprint corrections, 160 curb slots rebuilt. Protected narrower service lanes. Planned width is right-of-way, not a surveyed asphalt measurement.
- DHA commercial areas: 366 existing ordinary mixed-use apartment buildings across 13 districts (including Ittehad, Bukhari, Muslim), 4–6 storeys, shop frontages. Unit pairs only where shell size supports them; known dedicated buildings and adjacent residential property walls preserved.
- Local split screen: automatic independent native DS4 assignment, opt-in paired Direct DS4 fallback, seat toggles, replacement pairing and release-gated Options pause/resume. Legacy Coupe, camera, established control response and underlying motion simulation are retained.
- 19 version-pinned compressed parts, loader verifies size and SHA-256 to prevent stale/mixed game bytes. Established main game storage and root address retained.

## Verification completed before promotion
- Exact offline game SHA-256 474406d21e9b9904ad47f43b36abdc3aecc7b9471667655c799007b316a59dab; only the revision marker changed for publication. Release HTML SHA-256 0cb26b61bb86a916e38afe5f95e7d81aa20beb43218b5d023edf7fcb339e81bc.
- Software Chromium/WebGL: 2,637 road probes in Ittehad, 93 collisions to zero; 1,312/1,338 applicable raised-sidewalk center checks. 724,980 global collision probes, 154 flags cleared, 82 new flags confined to moved sidewalk car-radius samples (a car cannot fit a 1.5 m footpath), zero new roadway flags; 19,293 road segments and 35,253 lots retained. Matching six static views no page/GL errors. This is not a complete human road tour.
- All 366 apartment classifications and 4–6 storey metadata verified in the loaded game.
- Two simulated Gamepad API DS4s: independent 5/50/100/0% trigger values, separate motion, steering, right-stick and NOS; identical IDs on sparse slots 0 and 2, deliberately reverse-joined, under-load disconnect/pause, replacement index 4 and deliberate resume; mixed keyboard/DS4. Race, Tag and Free Roam passed. Two simulated direct-HID input reports verified separate analog input. No claim of physical DS4 or hardware vibration verification.
- Prior full road tour checkpoint on isolated preview: 435/19,293 edges, 22.612 km; incomplete and not retested on promoted revision.

## Deferred backlog
- Current, dated, location-matched Street View and recent image validation of exact facades/building heights/signage, including restaurants, fuel stations, Moin Khan Academy, Creek Vistas, Imtiaz, Nueplex and other landmarks. Ittehad plan width is inferred as-built; additional road-width and building-scale accuracy outside targeted corridors remains open. Verify every commercial district and missing buildings, per-building architectural identity, exact parcels, boundary wall dimensions, physical frontage and actual apartment floorplate evidence.
- Full road-by-road normal-physics drive, all districts, intersections, speedbreakers and interactable sidewalks, signal/streetlight/billboard inventory. Preview connector 1005 Saba Avenue unresolved (autopilot stall; geometric collision probes clear). Resume only on explicitly identified revision; no inflated coverage.
- Survey-grade vertical scale and street elevations, Khadda Market/Mujahid depressions, exact bridges, underpass ramps/clearances, sun/moon behavior, Phase 8/Do Darya coastline and rocks, parking garage B1/B2 actual layouts, missing building footprints and photo verification.
- Real Dell HD 520 performance/flicker/flight visibility and physical two-DS4 USB/Bluetooth verification; full 8-player online capacity and Karachiite recognition playtest. These checks are deferred, not silently marked passed.

Sources for commercial scale: DHA Karachi Building Control & Town Planning Regulations 2020, tables 5–6; Ittehad, Bukhari and Muslim Phase VI planning maps (third-party hosted copies). Open geodata and existing source notices retained. Maps supply planning dimensions, not surveyed as-built height/width.
