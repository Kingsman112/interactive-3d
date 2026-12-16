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
- Android Gradle compilation is configured, but this environment lacks a usable Android SDK and Gradle cannot load native libraries from its temporary filesystem. Run `npm run android:debug` on a machine with Android Studio or use the included GitHub Actions workflow.

## Remaining phases

- Add WallpaperService for static and live wallpaper application.
- Add native gallery MediaStore export for scoped Android storage.
- Add Android instrumentation and gesture tests on an emulator.
- Sign release builds and generate the Play Store AAB.
