# Favicon assets — CFI Fitness

This folder holds the site's favicon and PWA icons. The HTML `<head>` and
`manifest.json` / `browserconfig.xml` already reference these files, so simply
drop in the real exports (same filenames) when the brand mark is ready.

## Required files

| File                        | Size      | Used by                         |
| --------------------------- | --------- | ------------------------------- |
| `favicon.ico`               | 16/32/48  | Legacy browsers                 |
| `favicon-16x16.png`         | 16×16     | Modern browsers                 |
| `favicon-32x32.png`         | 32×32     | Modern browsers                 |
| `apple-touch-icon.png`      | 180×180   | iOS home screen                 |
| `android-chrome-192x192.png`| 192×192   | Android / PWA (`manifest.json`) |
| `android-chrome-512x512.png`| 512×512   | Android / PWA (`manifest.json`) |
| `mstile-150x150.png`        | 150×150   | Windows tiles (`browserconfig`) |
| `safari-pinned-tab.svg`     | vector    | Safari pinned tab (placeholder present) |

## How to generate

1. Design a square (512×512) master using the brand mark on a
   Carbon Black (`#0D0D0D`) background with the Electric Blue (`#00A8FF`) mark.
2. Export the sizes above, or use a generator such as realfavicongenerator.net.
3. Replace the placeholder files here — no HTML changes are needed.

**Theme colours:** background `#0D0D0D`, tile `#0D0D0D`, mask-icon `#00A8FF`.
