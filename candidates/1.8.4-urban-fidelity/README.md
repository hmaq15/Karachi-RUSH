# Karachi RUSH 1.8.4 Urban Fidelity — cumulative candidate
Separate existing candidate path only. Production remains unchanged. Release target 1.8.4:6e01da9df2edd6e6, SHA-256 66baf17268345a3dcc05633cab4894225a220a024e139aa2736375c3974fb814.
## Implemented since prior published candidate (8c84f4760e767797)
1. Seventeen source-backed road names, KPT exit slope continuity (two exits), 6,028 stale relief vertices corrected and one spurious arcade ramp removed.
2. 85 conservative residential plot enclosures, 549 solid wall segments/85 closed gates; 436 OSM floor tags. Exact cadastral boundaries and per-house heights remain unknown; 440 unresolved houses held.
3. Source-mapped Sea View wet/dry sand shading and all 412 existing Do Darya rock anchors refined.
4. Twelve verified business names/positions on existing footprint/sign meshes in Phase VIII, Bukhari and Zamzama.
5. Abu Talib mosque and Federation House source-informed architecture; Rashid modest nominal height correction.
6. Physical apartment galleries on 1,055 lots, 12,962 restored rooftop rims across LOD, six mapped roof shape corrections.
7. Mobile input: independent multitouch steer/gas/aim, clear input on cancellation, continuous NOS, visible gear action, pause and garage; real visual viewport bounds.
8. Astra architecture A integrated on newer build: Mohatta Palace and pavilions; all 12 Creek Vistas towers and central building parts; Creek Vistas mosque; +319.507m² source-mapped net footprint. Corrected local roof collision discrepancy from 2.162m to under 2mm against actual rendered triangles.
9. Optional `?clearflight` earlier coarse aerial overview; default retains prior threshold. Not a performance claim; fixed viewport software comparisons mixed, so opt-in only.
## Evidence
- 173,637 road + 64,917 footpath flags unchanged, 2,585 known pre-existing road obstacle samples unchanged. No newly flagged road/footpath blockage from cumulative patches.
- KPT actual normal-physics software runs: 237.21 and 206.79m; 287 sampled contacts grounded and no flight/height/collision errors. 
- 549/549 modeled wall segments and 85/85 gates passed midpoint collision; no exact ownership claim.
- 13,899 1m roof contact checks across 18 source-informed roofs; max mesh/contact discrepancy 1.957mm, zero missing roof.
- 8 mobile viewport sizes, real CDP multitouch verified, no clipped controls, unchanged locked DS4 mapping.
- Road source centerline proximity ~99.87% of 1,045.166km eligible in-bounds OSM length; not 99.87% real-world completeness.
- Actual matched renderer runs demonstrated no GL/page errors; neither of two speculative shader quick fixes earned a measured optimization claim. Physical HD 520/Dell remains untested. Existing QA query `?mapqa` exports 60 seconds of device telemetry with recording off/on.
- Published map baseline 1.8.4 was used only as the starting point. Individual realism remains source-dependent; no false assertion of survey-grade accuracy.
## Provisional grades (judgment, not surveys)
| System | Before | Current |
|---|---:|---:|
| Road geometry/names | 8.5 | 8.9 |
| Road surface/continuity | 8.7 | 9.0 |
| Bridges/underpasses | 7.8 | 8.5 |
| Terrain/elevation | 7.0 | 7.2 |
| Coast/beach/rocks | 7.8 | 8.5 |
| Plot layout | 7.2 | 7.8 |
| Building heights | 7.5 | 8.0 |
| Walls/gates | 8.5 | 8.8 |
| Foliage | 8.0 | 8.0 |
| Street lighting | 8.6 | 8.6 |
| Signs/furniture | 8.1 | 8.3 |
| District identity | 8.0 | 8.5 |
| Phase VIII completeness | 7.5 | 8.0 |
| Businesses/storefronts | 7.8 | 8.3 |
| Landmark architecture | 8.5 | 8.9 |
| Mosques | 7.5 | 8.4 |
| Individual architecture | 7.0 | 8.0 |
| Flicker/aerial visibility (default) | 8.2 | 8.2 |
| Premium rendering/optimization | 8.2 | 8.2 |
| Mobile/control parity | 8.0 | 8.8 |
Average 8.35/10. Target 9.5 remains unmet; do not lock. Accuracy limitations include actual per-property architectural references, exact current plot boundaries, street elevation/bridge surveys, foliage and furniture inventory, physical Dell and actual local recognition.
