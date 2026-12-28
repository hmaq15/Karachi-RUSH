# 1.7.4 Multiplayer — DS4 R1
- Fix automatic controller selection when a generic device is detected before a DualShock 4. Add an explicit device selector and gamepad connect/disconnect refresh.
- Add optional, user-initiated Direct DS4 WebHID input for supported Sony DS4 devices in solo and online modes (Chrome/Edge only); no automatic permissions, no native driver installation. Direct mode does not provide rumble; standard gamepad mode retains existing haptics.
- Keep native analog mapping, physics, controls and all multiplayer rules unchanged. Bump service-worker cache.
- Synthetic HID report tests: USB and Bluetooth parsing, analog triggers, all nine D-pad states, invalid reports rejected. Two browser clients: direct-mode simulated DS4 guest drove in PvE; late-connected virtual native DS4 guest drove in PvP. Both hosts saw the guest movement and no JS errors.
- Regression: 212 fixtures / 43,131 ticks and 759 haptic commands matched the prior multiplayer release byte-for-byte. Physical MacBook/DS4 and genuine WebHID are not verified.
- References: [Phaser GamepadPlugin](https://github.com/phaserjs/phaser/blob/v3.90.0/src/input/gamepad/GamepadPlugin.js), [W3C Gamepad](https://github.com/w3c/gamepad), [WebHID-DS4 report reference](https://github.com/TheBITLINK/WebHID-DS4/blob/master/src/index.ts), [Chrome WebHID examples](https://developer.chrome.com/docs/capabilities/web-apis/hid-examples). Original targeted adapter, no imported library.
- Rollback: 89a30dba5e790ea8e936ef64cac3df1ddb945c6b.
