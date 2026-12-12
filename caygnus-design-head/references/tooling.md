# Tooling

## Show options inline

- **Inline widget** (`show_widget`, read its `read_me` first): draw 3 to 5 options side by side as phone screens with one-click choice buttons (`sendPrompt`). Best for positioning territories and design languages.
- **AskUserQuestion with `preview`**: for text-shaped options (positioning statements, tagline sets).
- One decision per turn; the recommended option first.

## Draw from code

Write one Python generator in `docs/brand/scripts/gen.py` that writes every SVG: marks in a 48 grid, wordmarks as stroked monoline paths (round caps; no font dependency), lockups, `-dark` and `-reverse` variants, Android adaptive layers (108 dp canvas, art inside the 66 dp safe circle), Play 512 icon, favicon, feature graphic 1024×500. Change a value, rerun, every asset follows. Before shipping, outline the chosen wordmark to filled paths and fix optical spacing in a design tool.

## Look before you claim

`scripts/render.sh <file.html|svg> <out.png> [w] [h]` screenshots with headless Chrome. Build a contact sheet HTML that shows every asset at real sizes (marks at 48, 24 and 16px, icon in circle and squircle masks, themed monochrome), render it, and read the PNG. Send the sheet to the person when they ask to see assets.

## Contrast

`scripts/contrast.py FG BG [FG BG ...]` prints WCAG ratios as table rows. Check every text pair in light and dark, plus icon art pairs. Accent colours that fail as text get a darker "-ink" twin.

## Publish the brand page

Read the artifacts `guide` (pages, design) first. Keep the page source in `.scratch/brand/index.html`, reference SVGs by relative path, and `publish_files` with the page as `index.html` and each SVG from `docs/brand/` under its served path. Republish to the same slug on every change.

## Domains and names

RDAP answers availability without a registrar: `https://rdap.verisign.com/com/v1/domain/<name>.com`, `https://pubapi.registry.google/rdap/domain/<name>.app` (404 means unregistered). For a parked name, Afternic (`afternic.com/domain/<name>`) shows a buy-now price without a lead form.
