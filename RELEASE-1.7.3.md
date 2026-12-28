# Karachi RUSH 1.7.3 · Combat & Lighting
Validated locally prior to publishing. Base is 1.7.2 Frame Pacing commit 1881026fbaa7231259be0bb6a1230d6ef49ded6f; exact live HTML SHA256 244025b93720de1068550ea3470d697f7e29cb15f51c7ae374c0572394b8d76c.

- Medium/strong arcade assistance (existing game aim-assist settings) snaps the on-screen reticle to a visible fictional Moon near the aiming point. Light retains earlier soft assist, Off remains manual. Stable selection, manual disengage, blocked/dead/out-of-range release, no auto-fire. Prevents unintended target cycling while the current selection remains valid.
- World-space decorative turret orientation remains aligned with selected Moon during vehicle flips; roof-local mounting follows the actual car transform. Visible shot tracer originates at the animated barrel tip. Existing virtual hit/collision rules, rate, scoring and damage values unchanged except optional game lock-on assists aiming.
- R3 plus look-back works in either input order in Moon Hunters. Long L3 remains camera reset. Other modes retain their existing input mappings.
- NOS emissive flame, directional nearby illumination using existing shader computations; red tail lamps, red brakes, distinct white reverse lamps. Lights are visual-only. No new fullscreen bloom or dynamic shadows. Legacy Coupe benchmark.
- 4 appended recorder fields (moonLock173, rearBrake173, rearReverse173, jetGain173); original field order unchanged. Cache build id updated for 1.7.3.
- 212 regression scenarios (43,131 ticks) byte-match 1.7.2 existing state outputs; virtual actuator commands match. Real physical DS4 playtest, HD520 performance and multiplayer visual checks still required.
