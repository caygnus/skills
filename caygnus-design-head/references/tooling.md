# Tooling

## Show options

- **Inline widget** (`show_widget`; read its `read_me` first): 3 to 5 options side by side as phone screens with one-click choices (`sendPrompt`). Best for territories, languages and screens.
- **AskUserQuestion with `preview`** for text-shaped options (positioning lines, taglines).

## Draw from code

One Python generator, `docs/brand/scripts/gen.py`, writes every SVG: marks on a 48 grid, wordmarks as stroked monoline paths (no font dependency), lockups, `-dark` and `-reverse` variants, Android adaptive layers (108 dp canvas, art inside the 66 dp safe circle), Play 512 icon, favicon, feature graphic 1024×500. Before shipping, outline the chosen wordmark and fix its optical spacing in a design tool.

## Look, measure, check

- `scripts/render.sh <file> <out.png> [w] [h]` screenshots HTML or SVG with headless Chrome. Render a contact sheet (marks at 48, 24, 16px; icon in circle and squircle masks; themed monochrome) and read the PNG.
- `scripts/measure.js`: inject it into each board, run Chrome with `--dump-dom`, and parse `<pre id="OUT">`. Group the results by text style, colour, shadow, radius and size, then compare against the tokens.
- `scripts/contrast.py FG BG [FG BG ...]` prints WCAG ratios. Check every text pair in light and dark, white on every tone, and icon art. An accent that fails as text gets a darker "-ink" twin.

## Publish

Read the artifacts `guide` (pages, design) first. Keep the page source in `.scratch/brand/`, reference SVGs by relative path, and `publish_files` with each SVG under its served path. Republish to the same slug. On a shared or public canvas, read the live files and version before every publish and pass that `base_version` and the share mode.

## Domains

RDAP answers availability without a registrar: `https://rdap.verisign.com/com/v1/domain/<name>.com`, `https://pubapi.registry.google/rdap/domain/<name>.app` (404 means free). Afternic (`afternic.com/domain/<name>`) shows a parked name's buy-now price.
