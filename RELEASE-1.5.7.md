# Karachi RUSH 1.5.7 candidate

The right stick now holds a world direction through turns, flight and water. Vertical range runs from 80° down to 85° up. No target magnetism. Triangle remains fire. Try R3 with Close for Moon Hunters. Hold Down on the D-pad and tap R3 to return to chase. When R3 fires, Down + L3 cycles camera. When L3 fires, Down + L3 restores interaction. The chords are provisional pending hardware tests.

Independent controller settings include horizontal and vertical speed, inversion, curve and inner and outer deadzones. The raised manual camera probes the environment and compresses near cover. The weapon checks the sight ray and then the muzzle path. The fallback shows direction and elevation. The results screen distinguishes direct Moon shots. The city, vehicle simulation and enemy health remain unchanged.

## Status and rollback

Isolated candidate only. Physical DS4, two pads, Intel HD 520 performance, extended soak and remaining manual checks pending. No main promotion. Production baseline 19b7aa64570ca392b24a061a94a54a8230c29977. Restore index.html and sw.js together from that revision if promotion is later reverted. Close all app tabs, reopen online, check the title and controller settings, and repeat offline. The candidate keeps the prior worker cache and namespaces its own cache by scope.

## Build

The repository serves a self-contained root index.html. Use the versioned build script and combat.js in engineering/157 with a copy of the previous root index.html named base.html, and an empty game directory. Run python3 build157.py there. The generated game/index.html must match the candidate root index.html. Use the candidate root worker and existing manifest and classic file alongside it. The source archive includes the frozen baseline, runnable directory, QA scripts and complete earlier generator inputs. For the private comparison page run python3 bench.py in the source folder. Do not publish benchmark instrumentation.
