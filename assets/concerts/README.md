# Concert posters

One folder per season, e.g. `2026-christmas/`, holding that season's poster images.
Point to them from `src/data/concert.js` (`poster.banner`, `poster.portrait`, `poster.mobile`).

Suggested files:

| File           | Shape                        | Used for                                  |
|----------------|------------------------------|-------------------------------------------|
| `portrait.jpg` | tall, roughly 3:4            | desktop/tablet, "side" layout             |
| `banner.jpg`   | wide/landscape               | desktop/tablet, "banner" layout           |
| `mobile.jpg`   | tall phone shape, ~9:16      | phones (falls back to portrait if absent) |

Export as JPG (or WebP) around 2000px on the long side, roughly 300–800 KB each.
Full-size PNG exports (10+ MB) will make the page slow. On a Mac:

    sips -Z 2000 -s format jpeg -s formatOptions 82 Poster.png --out assets/concerts/2026-christmas/portrait.jpg
