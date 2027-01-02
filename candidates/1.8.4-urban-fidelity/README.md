# Karachi RUSH 1.8.4 Urban Fidelity preview
Revision `1.8.4:b0166b06433274a4`. Candidate only; production entry point unchanged.

## Recent fixes
- Garage: continuous in-game approach, ramp down to B1/B2 and back up. Relocated to the corner requested by the player. Internal layout/dimensions are fictional and the precise real visitor ramp location was not independently verified. Solo 3D modes only. No interaction portal.
- NOS: identical measured boost lens/FOV/exposure across eight mode configurations, including independent local split-screen seats. Online relay stub only.
- Mujahid: corrected two conflicting road-facing building edges; smooth localized terrain adjustment informed by SRTM/Copernicus coarse surface profiles and local player feedback. Modeled descent approximately 5.3 m, rise 7.0 m; not a survey.
- Public landmark exteriors: Zamzama Domino’s, Faysal Bank, Creek Walk, Dolmen Mall exterior and current SPAR identity. Imtiaz Mega Zamzama, Das Numberi Sea View, Byco forecourt and a separate Phase 8 Byco model. Estimates remain estimates, not architectural surveys.
- Chain branch work: eight added physical frontages, four existing signs upgraded, mapped fuel brand corrections, 49 source-backed map labels. Unmatched building/tenant sites explicitly marked; not every branch physically modeled or verified.
- Streetlights: 6,121 additional modeled poles before merged fit guards, using explicit OSM illuminated-road evidence. Modeled proximity coverage 31.1 to 82.7% of 566 km eligible OSM-lit road length. Warm/cool identity preserved, same atlas size, no new draw calls in five independent paired nighttime samples. Individual positions are estimates.
- Removed 123 fictional arcade ramps; 123 aerial pickup anchors retained. Two mapped physical speed humps replace the arcade launch treatment, approximately 90 mm high / 3.6 m long, not a complete real-world hump inventory. Structural grades and garage retained.

## Verification
Exact merged HTML passed JS syntax, 173,637 road and 64,917 sidewalk probes (two preexisting blocked road samples cleared; zero new blocked samples), eight NOS configurations, garage continuous five-stage drive and HUD restoration, Free Drive/pause smoke, zero captured GL/JS errors. Additional independent component tests for exteriors, lamps and speed humps passed. Physical Dell/DS4 validation, exhaustive branch/road asset inventory and survey-grade accuracy remain pending. No 9.5 score claimed.

Sources: [OpenStreetMap attribution](https://www.openstreetmap.org/copyright), [Copernicus DEM](https://copernicus-dem-30m.s3.amazonaws.com/readme.html), [SRTM30](https://www.opentopodata.org/datasets/srtm/), [Dolmen REIT](https://www.arifhabibdolmenreit.com/properties/dolmen-mall/), [SPAR announcement](https://spar-international.com/news/spar-pakistan-opens-new-destination-supermarket-in-karachi/), [Faysal Bank branch list](https://www.faysalbank.com/assets/documents/Evening-Banking-Branches-List-8-May-2025.pdf), [Creek Walk reportage](https://www.dawn.com/news/1964667). Open-data coordinates and original model geometry; visual references not embedded. Brand identifiers are property of their respective owners.
