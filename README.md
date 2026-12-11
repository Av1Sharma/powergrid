# PowerGrid

Explore the power plants, transmission routes, fuel mix, and electricity prices associated with a U.S. city or ZIP code.

**Live site:** [powergrid-atlas.asharmava1.chatgpt.site](https://powergrid-atlas.asharmava1.chatgpt.site/)

## Run locally

Requires Python 3. From the repository root:

```sh
python3 dev_server.py
```

Open [localhost:5187](http://localhost:5187). To choose a different port, run `python3 dev_server.py --port 5188`. The local server supports direct ZIP-code URLs. No installation or API key is required.

## Project layout

- `dev_server.py` — local HTTP server and ZIP route fallback.
- `dist/index.html` — page markup, metadata, and source credits.
- `dist/assets/powergrid-ux.js` — search enhancements, navigation, and map legend.
- `dist/assets/powergrid.css`, `powergrid-theme.css`, and `liquid-glass.css` — responsive layout, colors, and glass styling.
- `dist/assets/index-*.js`, `format-*.js`, and `*-worker-*.js` — bundled map, calculation, and rendering engine. These files are minified upstream artifacts; original source maps are not available in this repository.
- `dist/data/` — bundled geographic, utility, generation, and price data.

Run `npm run check` to check JavaScript syntax. Reload the browser after editing files in `dist/`.

## Data and attribution

PowerGrid is adapted from [Headwatts](https://headwatts.rmcentush.com/). The bundled data is a snapshot through November 2026, collected on December 8, 2026. Hourly values, routes, and prices are estimates, not live measurements. The site's About dialog describes the methodology and source coverage.

Power-line data includes © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the [Open Database License](https://opendatacommons.org/licenses/odbl/). Other datasets may have their own licenses and attribution requirements; see the About dialog for details. The original project's bundled code and assets are included for this adaptation; no blanket license is asserted for third-party material.

## Deployment

The site is a static application. Serve `dist/` with a fallback to `index.html` for five-digit ZIP-code routes. The public live site is hosted separately; changes pushed here do not automatically deploy it.
