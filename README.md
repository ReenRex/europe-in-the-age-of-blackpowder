# Europe in the Age of Blackpowder

A plain HTML website for links to maps of Europe from the 18th and 19th centuries, published with GitHub Pages.

## What each file does

| File | What it is |
|---|---|
| `index.html` | Home page: the site title and description |
| `maps.html` | Maps page: the interactive map |
| `articles.html` | Articles page (empty for now) |
| `style.css` | The look of every page: fonts, colours, layout |
| `js/map.js` | The code that draws the interactive map |
| `area-picker.html`, `js/area-picker.js` | Area picker: a tool for drawing the area a map covers (not linked from the menu) |
| `data/maps.js` | The list of historical maps |
| `data/areas.js` | Named areas (Bohemia, Moravia, ...) that maps can share |
| `data/countries.js` | Present-day country borders (Natural Earth, public domain) |
| `lib/leaflet/` | Leaflet, the free map library the map uses (BSD licence) |
| `lib/maplibre/` | MapLibre, which draws the background map (BSD licence) |
| `lib/maplibre-gl-leaflet/` | Small plugin that lets Leaflet show the MapLibre background (ISC licence) |

The background map comes from [OpenFreeMap](https://openfreemap.org) ("Liberty" style), which is free and needs no account or key.

## Editing

- To add a map, open `data/maps.js` and add an entry between the "Your maps go below/above this line" comments. Instructions are at the top of that file.
- To show the area a map covers, give it an `area:` line: either the name of an area in `data/areas.js`, or a line from the area picker (`area-picker.html` on the live site).
- To change the home page text, edit `index.html` between the `PLACEHOLDER` comments.
- The left-hand menu is copied into each page. If you add a menu item, add it to every page.
