# Forma — Interactive 3D wallpaper generator

[![Open Forma, a free kinetic art studio](public/forma.png)](https://kingsman112.github.io/interactive-3d/)

**[Open the studio](https://kingsman112.github.io/interactive-3d/)** · [Try today's remix](https://kingsman112.github.io/interactive-3d/#daily) · [Explore the gallery](https://kingsman112.github.io/interactive-3d/gallery.html) · [Watch the 9-second demo](https://kingsman112.github.io/interactive-3d/forma-demo.mp4)

Make a moving sculpture, [animate a name](https://kingsman112.github.io/interactive-3d/#nova), or turn a photo into a relief. Drag to orbit, pick two colors in **Effects**, or press **S** to shuffle. Try chrome, glass, neon and satin with a galaxy or a star field. Creation and export run locally in your browser without an account.

## Get a moving file

Choose **Export**, select MP4, WebM or GIF, choose a size and duration, then click **Create loop**. After the preview appears, use **Download**. Enable repeat in your video player for continuous playback. A PNG always saves one frame.

| Format | Options |
| --- | --- |
| MP4 / WebM | H.264 or VP8 at 24 fps, 360, 720 or 1080 pixels on the short side |
| GIF | 12 fps, 288, 432 or 576 pixels on the short side |
| PNG / transparent PNG | Current view, 1440 × 3200 phone, 3840 × 2160 desktop or 2048 × 2048 square |

Loops are 5, 10 or 15 seconds. **Sound** lets the microphone or a local music file affect the animation. Exports use recent audio levels and are silent. Video encoding requires WebCodecs and the relevant browser codec on HTTPS or localhost. Use GIF when video encoding is unavailable. Larger exports can take longer than the playback duration.

Photos and audio stay on the device. Photo results are shared as files. Editable design links include the text of any name you add. Names support up to 18 characters from the bundled Manrope subset, including Latin, Greek and Cyrillic letters.

## Remix with a friend

Open the [daily design](https://kingsman112.github.io/interactive-3d/#daily) and give yourselves 30 seconds to turn the same sculpture into two different wallpapers. Use **Share** to swap editable links. A new starting point appears each day at midnight UTC.

For a public entry, use **Share → Submit to the community on GitHub** and confirm the prefilled issue. Keep the [Forma] prefix and link intact. The [community gallery](https://kingsman112.github.io/interactive-3d/gallery.html#community) uses the latest 100 open issues. A thumbs up on the initial post counts as a vote. The weekly ranking starts Monday UTC. A GitHub account is required to submit or vote. Maintainers can close an issue to remove its entry.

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

## Privacy and activity

[Local activity](https://kingsman112.github.io/interactive-3d/insights.html) displays counts for the current browser for up to 30 UTC days. Pause or clear them any time. Do Not Track and Global Privacy Control disable counting. No site-wide tracker is active. An [optional counter](counter/) is provided separately.

## Run locally

Use Node.js 22.13+ and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for counter, loop, preset and shared-link tests. `npm run build` type-checks the app and writes a static site to `docs/`. Run `npm run preview` to inspect the build.

## How it works

- `src/scene.ts` renders an instanced rounded box stack in Three.js with a custom lighting and gradient shader, damped motion and clamped animation steps.
- `src/design.ts` holds the presets, daily seed generator and validation for editable links. The URL fragment stores the settings and starting pose locally. A shared snapshot stays the same on future dates.
- `src/objects.ts` constructs lettering from local Manrope outlines, a displaced photo grid and a seeded particle field. Regenerate `src/outline.json` with `python scripts/typeface.py` using fonttools and brotli.
- `src/encode.ts` samples a complete cycle at fixed timestamps, encodes locally with WebCodecs or gifenc and packages video via mp4-muxer or webm-muxer.
- `src/output.ts` handles clipboard and device sharing, PNG previews and downloads. The renderer briefly switches resolution for wallpapers.
- `gallery.html` links directly to six designs. Each thumbnail and the promotional clip came from the studio renderer. The clip only downloads when requested.

## Publishing

GitHub Pages serves the root of `gh-pages`. After building, committing and pushing `main`, publish the contents of the committed `docs` tree from a clean checkout with the following commands. The push is a fast-forward from the last release.

```sh
git fetch origin gh-pages
release=$(git commit-tree HEAD:docs -p origin/gh-pages -m "Publish Forma $(git rev-parse --short HEAD)")
git push origin "$release:refs/heads/gh-pages"
```
