# Concert posters

One folder per season (e.g. `cradle/`), referenced from `src/data/concert.js`.

- `banner.jpg` 16:9, `portrait.jpg` 4:5, `mobile.jpg` 9:16, `title.webp` (optional landing artwork)
- Export around 2000px on the long side; keep full-size originals in `assets/archive/`.

      sips -Z 2000 -s format jpeg -s formatOptions 82 Poster.png --out banner.jpg
