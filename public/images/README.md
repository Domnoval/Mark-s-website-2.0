# /public/images

This is where photos go — both the hero poster and any future imagery we wire into the site (gathering spaces, day/night, details, facilitator portrait, etc.).

## Naming convention

Keep filenames lowercase, hyphenated, and descriptive. Examples:

- `hero-poster.jpg` — single-frame still of the hero video (used as fallback)
- `aerial-day.jpg`, `aerial-night.jpg` — drone shots
- `gate-arrival.jpg` — front entry / arrival sequence
- `skydeck.jpg` — roof deck
- `living-room.jpg`, `dining-indoor.jpg`, `dining-outdoor.jpg`
- `pool-day.jpg`, `pool-night.jpg`
- `mark-portrait.jpg` — Led at Lionsgate facilitator photo
- `meditation-space.jpg`

## Image specs

- **Format:** `.jpg` for photos, `.png` only if you need transparency
- **Width:** 2400px max — anything larger is wasted on web
- **Compression:** Aim for under 500 KB per image. Use [Squoosh](https://squoosh.app/) or `mozjpeg` to compress without losing visible quality.
- **Color profile:** sRGB (not Adobe RGB or Display P3 — those look wrong on most browsers)

## Workflow when adding a new photo

1. Resize / compress on your machine
2. Drop the file in this folder
3. Reference it in a component as `/images/<filename>` (no `public/` prefix — Vite handles that)
