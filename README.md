# GlyphLab

**Make a mark.** GlyphLab is a tiny, offline-first badge and logo studio that runs entirely in your browser. It is dependency-free: no account, no uploads, no analytics, and no server-side processing.

## Features

- Four editable badge silhouettes: circle, rounded square, hexagon, and shield.
- Editable title, subtitle, and six center-symbol choices.
- Three independent colors, five curated palettes, and four starter presets.
- Symbol sizing, border weight, optional double border, and subtle texture.
- Live SVG preview with optional grid and expanded canvas.
- Undo/redo, reset, copy SVG, download SVG, and 2048 × 2048 PNG export.
- Responsive layout, keyboard shortcuts, reduced-motion support, and accessible control labels.
- Installable web-app metadata and 192/512 px icons.
- A small service worker caches the app shell and icons for repeat/offline use after the first successful visit.

## Use it

Visit **https://renner-prox.github.io/glyphlab/** or download/clone this repository and open `index.html`. The editor itself uses no external libraries or network APIs. The service worker requires HTTPS or localhost; opening the file directly still works, but offline caching will not be available.

## Keyboard shortcuts

- `Ctrl/⌘ + Z` — Undo
- `Ctrl/⌘ + Shift + Z` or `Ctrl/⌘ + Y` — Redo
- `Escape` — Close expanded preview

## Export details

SVG export preserves vector sharpness and has a transparent page outside the badge. PNG export renders at 2048 × 2048 pixels with transparency outside the design. Browser clipboard permissions may vary; if copy is unavailable, download the SVG instead.

## Privacy

All design state stays in the current page. GlyphLab does not transmit designs, use cookies, or collect analytics. The service worker stores only the static application shell on the device.

## Development

No build step or package installation is needed. Main files: `index.html`, `style.css`, `app.js`, `sw.js`, and `manifest.webmanifest`.

## License

MIT. See [LICENSE](LICENSE).
