# Android build

The phone app is an Expo project in `mobile/`. It builds on CI, not on a
workstation without the Android SDK.

## What CI does

`.github/workflows/android.yml` runs on every push that touches `mobile/` or the
Rust link module:

1. Installs Node 22, a stable Rust toolchain with the four Android targets, and
   the Android SDK plus NDK `27.1.12297006`.
2. Installs the root and mobile npm dependencies.
3. Runs `expo prebuild --platform android --clean`, which generates `mobile/android`
   from `app.json`. The generated folder is never committed.
4. Builds `crates/mobile-link` for all four ABIs with `npm run native:android`.
   That step needs `ANDROID_NDK_HOME`; the script reads it and picks the API 24
   clang per target.
5. Assembles a debug APK and uploads it as the `leme-debug-apk` artifact.

A debug APK is signed with the generated debug keystore, so the workflow needs no
secrets. Release signing and store upload are a separate step, once a keystore
exists in the vault.

## Local build

Requires Android Studio's SDK and NDK installed, plus the Rust targets. This VPS
has neither on purpose, so builds happen in CI.

```bash
cd mobile
npx expo prebuild --platform android
npm run native:android
cd android && ./gradlew :app:assembleDebug
```

## Installing on a phone

`adb` keeps no device list between runs. Pairing stores a key, not an address,
and wireless debugging changes its port every time it is toggled, so
`adb connect <host:port>` is needed for each new session. mDNS discovery is the
only automatic path. It does not cross subnets or a VPN, so a laptop on the
same network sees the phone and a remote server does not.

`bin/android-install` remembers the address once, tries mDNS when there is no
saved one, connects, installs the alpha APK and verifies the package:

```bash
bin/android-install              # reuse the saved address, else mDNS
bin/android-install 192.168.0.42:41234
```

For a stable address, `adb tcpip 5555` on the phone fixes the port. Leme's own
pairing in Settings → Mobile is a different channel. It authenticates the app to
the host over QUIC and the app stores it, so adb cannot use it.

## Identity

`mobile/app.json` owns the Android identity: package id `dev.leme.mobile`, scheme
`leme`, icon layers in `assets/images`, and the microphone and foreground-service
permissions kept blocked until voice mode lands.
