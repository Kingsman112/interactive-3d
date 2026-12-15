# Forma — Interactive 3D wallpaper generator

[![Open Forma, a free kinetic art studio](public/forma.png)](https://kingsman112.github.io/interactive-3d/)

**[Open the studio](https://kingsman112.github.io/interactive-3d/)** · [Try today's remix](https://kingsman112.github.io/interactive-3d/#daily) · [Explore the gallery](https://kingsman112.github.io/interactive-3d/gallery.html) · [Watch the 9-second demo](https://kingsman112.github.io/interactive-3d/forma-demo.mp4)

Make a moving sculpture in your browser. Drag to rotate, change the finish, or press **S** to shuffle. Pause on a frame you like and export it as a phone wallpaper, 4K desktop background or square PNG. No signup or external assets.

## Remix with a friend

Open the [daily design](https://kingsman112.github.io/interactive-3d/#daily) and give yourselves 30 seconds to turn the same sculpture into two different wallpapers. Use **Share** to swap editable links. A new starting point appears each day at midnight UTC.

Or pick a design to edit now.

| [Afterglow](https://kingsman112.github.io/interactive-3d/#afterglow) | [Riptide](https://kingsman112.github.io/interactive-3d/#riptide) | [Parade](https://kingsman112.github.io/interactive-3d/#parade) |
| --- | --- | --- |
| [![Solar helix](public/art/afterglow.webp)](https://kingsman112.github.io/interactive-3d/#afterglow) | [![Lagoon ripple](public/art/riptide.webp)](https://kingsman112.github.io/interactive-3d/#riptide) | [![Bloom orbit](public/art/parade.webp)](https://kingsman112.github.io/interactive-3d/#parade) |

## Controls

- Drag or use arrow keys to orbit. Scroll, pinch or press + and − to zoom.
- Keys 1–5 switch forms. Space toggles playback outside focused buttons.
- R restores defaults. F toggles fullscreen or a distraction-free view.
- Reduced-motion preferences start the scene paused.

The studio requires WebGL 2. The gallery is static HTML and also works without JavaScript.

## Run locally

Use Node.js 22.13+ and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for preset and shared-link tests. `npm run build` type-checks the app and writes a static site to `docs/`. Run `npm run preview` to inspect the build.

## How it works

- `src/scene.ts` renders an instanced rounded box stack in Three.js with a custom lighting and gradient shader, damped motion and clamped animation steps.
- `src/design.ts` holds the presets, daily seed generator and validation for editable links. The URL fragment stores the settings and starting pose locally. A shared snapshot stays the same on future dates.
- `src/output.ts` handles clipboard and device sharing, PNG previews and downloads. The renderer briefly switches resolution for wallpapers.
- `gallery.html` links directly to six designs. Each thumbnail and the promotional clip came from the studio renderer. The clip only downloads when requested.

## Publishing

GitHub Pages serves the root of `gh-pages`. After building and committing on `main`, publish the contents of the committed `docs` tree from a clean checkout with the following commands. The push is a fast-forward from the last release.

```sh
git fetch origin gh-pages
release=$(git commit-tree HEAD:docs -p origin/gh-pages -m "Publish Forma $(git rev-parse --short HEAD)")
git push origin "$release:refs/heads/gh-pages"
```
