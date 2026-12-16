# Forma Android progress

Branch: `mobile-app`

## Phase 1

- Inspected the existing Three.js renderer, local fonts, shaders, ONNX depth assets, export pipeline and current model collection.
- Added Capacitor 7 core, Android, App, Camera, Filesystem, Haptics and Share plugins.
- Generated the Android Studio project under `android/` with app id `studio.forma.kinetic`.
- Added edge-to-edge Android window configuration, Forma splash assets, adaptive icon assets and locally bundled web resources.

## Phase 2

- Added `src/native.ts` as the shared native bridge.
- Android uses native haptic impact on touch, Android Camera/photo picker, native sharing, Documents/Forma file saves and App lifecycle pause/resume.
- The browser continues using its existing HTML picker, Web Share fallback and download behavior.

## Current verification

- `npm run build` passes.
- `npm test` passes with the existing model/material tests.
- `npx cap sync android` passes and copies the full offline renderer into APK assets.
- GitHub Actions run `49874202882` completed successfully and produced the `forma-debug-apk` artifact.
- Android starts with Ultra Realistic quality and automatic motion on first launch; explicit choices persist locally.
- Added native GitHub release update checks, progress download, SHA-256 verification, installed-signing-key verification and Android installer handoff.
- Added system-bar/display-cutout insets handling for edge-to-edge layouts.
- Added a release workflow that versions builds, creates checksums/metadata and publishes a signed release when the four Android signing secrets are configured.
- Android Gradle compilation is configured, but this environment lacks a usable Android SDK and Gradle cannot load native libraries from its temporary filesystem. Run `npm run android:debug` on a machine with Android Studio or use the included GitHub Actions workflow.

## Remaining phases

- Add WallpaperService for static and live wallpaper application.
- Add native gallery MediaStore export for scoped Android storage.
- Add Android instrumentation and gesture tests on an emulator.
- Sign release builds and generate the Play Store AAB.

## Update signing note

The current CI debug APK is signed by GitHub's ephemeral debug key. It cannot receive a future release signed by a different key. Configure a permanent keystore through `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD` before publishing releases; users who installed the debug APK will need one manual uninstall/reinstall to move to that release identity. Future releases signed by the same permanent key update in place and preserve app data.
