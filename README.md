# Hub & Spoke

A 3D bike ride through Boston that runs in the browser as one HTML file.

To play, download `dist/index.html` and open it in a browser. To build it yourself:

    npm install
    node build.mjs          # writes dist/index.html (--dev keeps the code readable)
    node tools/lint.mjs     # undefined names and similar mistakes

| Path | What it holds |
| --- | --- |
| `src/game.js` | World building, streaming, traffic, people, bike physics, map, photo mode, seasons |
| `src/vehicles.js` | Cars, trucks, scooters, mopeds, cargo bikes, strollers and other props |
| `src/landmarks.js` | Shapes the open data leaves out: steeples, clocks, the Cathedral, the art and science museums, the Quincy Market dome, the sign over Kenmore Square, floodlights, court nets |
| `src/ground.js` | Ground textures and wear, covers, drains, lane symbols, tree pits and flowers |
| `src/facades.js` | Wall pictures for apartments, offices, lofts, side walls and glass towers; tar, planks and slabs for bridges and quays |
| `src/places.js` | Landmarks and district names outside the first ride area, by latitude and longitude |
| `src/data.js` | Unpacks the map data and tidies bike lanes |
| `src/index.html` | Page, styles, menus |
| `data/world.json` | Back Bay, Beacon Hill, the Common and Copley: always loaded |
| `data/outer.json` | Everything else, in 260 m tiles built as the rider gets near |
| `tools/fetch.py`, `dem.py`, `world.py` | Rebuild `outer.json` from Overture Maps and USGS elevation |
| `tools/bikes.py` | Then corrects bike lanes and docks with the City of Boston 2024 bike network and the Bluebikes feed |
| `tools/spans.py` | Reads the flat city in `data/flat/` (what `world.py` and `bikes.py` write), works out bridge heights, sinks the highways under city streets, digs the road tunnel entrances, joins loose ramps, closes ways nobody could ride (no headroom, off the map), and writes `data/world.json` and `data/outer.json` |
| `tools/rails.py` | Run after `spans.py`. Adds T and commuter rail tracks, trains, platforms and tunnel mouths, parking lots, rail yards, wharves and missing buildings, places real street lamps and garage doors, stop and yield signs and fountains, moves trees and furniture off the paths, opens fences and railings where a path crosses, and closes ways that run into buildings |
| `tools/buses.py` | Run after `rails.py`. Matches the MBTA bus lines and stops to the streets (needs `raw/gtfs/g.zip` from https://cdn.mbta.com/MBTA_GTFS.zip) |
| `tools/passages.py` | Run after `buses.py`. Opens the covered passages in the map data: an archway through the building and the way through it |
| `tools/links.py` | Run after `passages.py`. Joins cut-off courtyards and campus paths to the rest of the network |
| `tools/sights.py` | Run last, after `links.py`. Draws sports fields with their markings, nets, hoops and goals, and rebuilds the parts of Fenway Park, City Hall, TD Garden, the ICA, Symphony Hall, the Cathedral and two museums |
| `tools/check/through.py` | Lists ways that run through the inside of a building |
| `tools/check/twins.py` | Lists walls of two buildings drawn in the same place, which would shimmer |
| `tools/check/walls.mjs` | Lists walls and posts standing across a way bikes can ride (`walls.mjs 0 3` does the first third) |
| `tools/check/hunt.mjs` | Rides random trips for about a minute (`node tools/check/hunt.mjs 7`, any number picks other trips) and prints where the bike got stuck |
| `tools/check/seam.mjs` | Walks every rideable stretch and lists steps over 30 cm |
| `tools/audit.py` | Compares the game with the open data and lists what is missing or impossible |
| `tools/map.py` | Paints the map data to a PNG for checking |
| `tools/play.mjs` | Opens the game in a headless browser. Set `window.__hold`, then step it with `__g.tick(dt, render)` |

To add a landmark, add a line to `src/places.js`. It then shows up on the map and in the stamp book. New ones go at the end, because saved stamps are stored by position.

Data: OpenStreetMap contributors (ODbL), Overture Maps Foundation, USGS 3DEP, City of Boston building heights and 2024 bike network (PDDL), Bluebikes station feed, MBTA schedules (GTFS, provided by MassDOT). Not affiliated with the MBTA or Bluebikes.
