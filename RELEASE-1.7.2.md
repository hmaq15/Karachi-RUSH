# Karachi RUSH 1.7.2 — Frame Pacing

The expanded map now skips redundant controller redraws when idle and reuses projected street paths during pan and zoom. Dynamic markers and remote players still update. Browsers without Path2D use the previous drawing loop. Physics still pauses in the overview.

- Keep High graphics and gameplay rules. Use smaller incremental city upload chunks and account for input work before scheduling map and tile work. Skip unchanged HUD text writes and reuse identical logged controller data.
- Save explicit clock and map diagnostics alongside the existing input, tick and timing arrays. The game recorder now captures the overview when changed and periodically when stationary. Capture still uses the existing video settings.
- For diagnostics only, append ?profile172 to the normal game URL. Read window.krProfile172() for the most recent 900 callbacks. Timings are in ms except dt and debt (seconds). GPU timing is optional, sampled asynchronously with the WebGL disjoint timer extension. A null result means unavailable. lastGpuMs is the most recent completed sample. Profile without the flag for release measurements.
- The 10/10 hardware target requires separate physical testing on the Intel HD 520. Check real presentation, active input intervals, time from map close to driving, worst consecutive missed refreshes, memory, capture sync, reconnect and two-peer performance. Separate overview time and warmup. Keep every outlier in the full report.

Reference designs reviewed include MapLibre GL JS triggerRepaint, Chrome web-vitals attribution, W3C Long Animation Frames, Khronos WebGL timer queries, Perfetto FrameTimeline and Spector.js. No new third-party dependencies or copied source. Restore index.html and sw.js from 9e6003bd79133a43e791d57de0982b040477a347 together if a rollback is needed.
