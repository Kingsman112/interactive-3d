# Forma — Kinetic Studio

An interactive WebGL 2 sculpture editor. Drag to orbit, scroll or pinch to zoom, and use the parameter drawer to adjust the finish, layer count, twist, separation and motion. Export PNG saves the canvas without the surrounding controls.

## Run locally

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

For production, run `npm run build` and then `npm run preview`. The build type-checks TypeScript and outputs a self-contained static site with relative paths in `docs/`. For GitHub Pages select **Deploy from a branch → main → /docs**. Commit the regenerated directory when changing the source.

## Controls

- 1–5 selects a form. Arrow keys orbit when a slider is not focused.
- + and − zoom. Space toggles playback outside focused buttons.
- R restores defaults. F toggles fullscreen or a distraction-free view on browsers without fullscreen support.
- Reduced-motion preferences start the scene paused.

## Implementation

- src/scene.ts uses a shared rounded box mesh, instance transforms and a custom lighting shader. The shadow is an analytical gradient. Animation uses clamped elapsed time and a damped camera. Paused scenes skip unchanged draws.
- src/main.ts connects the typed model to native controls, pointer gestures, keyboard input, PNG capture and lifecycle events.
- src/icons.ts and public/mark.svg contain the vector artwork. Manrope and Three.js ship locally with their licenses.

## QA

Tested production files in Chromium using software WebGL at 1440×900, 390×844, 1024×1200 and 740×375. Checked form cycling and shortcuts, swatches, slider endpoints, rotation, pause, reset, drag, wheel, zoom buttons, fullscreen shortcut, help dialog and a decodable PNG export. The compact layout collapses the controls and reserves vertical room for navigation. Software rendering reported GPU readback performance warnings during capture. Device-specific frame rates and physical multitouch remain unverified.
