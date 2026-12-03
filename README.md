# CALIDEX — a California map

*(formerly "California's Gold"; the repo/URL keeps the `californias-gold` name.)*

An interactive map of vintage Americana across California: programmatic
architecture, neon signs, motor courts, soda fountains, and old-school
institutions worth pulling over for. Tap a dot for its name, a short note,
and a one-tap **Apple Maps directions** link.

Built from a personal Notion catalog organized by region. Live at
**https://stayontarget1.github.io/californias-gold/**

## How it works

- `data/*.md` — the catalog, one file per region (name, category, Apple Maps
  query, and a short description per place). Researched entries include a source
  link and a verified map pin that the geocoder preserves on rebuild.
- `geocode.py` — parses the catalog and geocodes every place to lat/lng using
  the US Census geocoder (street addresses) with an OpenStreetMap Nominatim
  fallback (named spots like trailheads and ghost towns). Writes `places.json`.
- `national.py` — builds `national.json` (every US National Park and Monument).
- `index.html` + `app.css` + `app.js` — the app. MapLibre GL (vendored in
  `vendor/`, no CDN) draws vector maps from OpenFreeMap (free, no API key).
  Plain-English search ("coffee in the South Bay", "bars near me"), category
  chips, a draggable place sheet and saved places all live on the page. Saved
  places are stored on the device (Export/Import in the ⋯ menu makes a backup).
  Type is Inter (vendored in `vendor/fonts`). No analytics, no trackers.
- `areas.js` — a deliberately coarse map of Southern California for visitors:
  regions (Los Angeles, Orange County…), neighborhoods (Hollywood, South Bay…),
  airports and big landmarks, each with a rough center, radius and one-line
  description. Drives the area names on the map, the Getting around guide (the
  compass button), area pages, and searches like "coffee near LAX".
- `sw.js` — offline support. **Bump `CACHE` in `sw.js` whenever you change the
  app or the data**, or phones keep the old copy. The map engine, font and icons
  sit in a separate `VENDOR_CACHE` that survives releases, so updates stay small;
  bump `VENDOR_CACHE` only when one of those files changes (e.g. a MapLibre upgrade).

Links like `…/californias-gold/#p=<place-id>` open straight to a place, and
`#a=<area-id>` (e.g. `#a=southbay`, `#a=lax`) to an area page.

To rebuild the data after editing the catalog:

```sh
python3 geocode.py   # regenerates places.json
```

To preview locally: `python3 -m http.server 8765` and open http://localhost:8765
(the offline cache is skipped on localhost).

## Credits

Map data &copy; OpenStreetMap contributors; tiles by OpenFreeMap / OpenMapTiles; MapLibre GL JS (BSD-3). Geocoding by the US
Census Bureau and OpenStreetMap Nominatim.
