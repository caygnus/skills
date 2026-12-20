# Design system docs

Shape the system like [shadcn/ui](https://ui.shadcn.com): docs a person reads and a registry an agent pulls.

## Files

| File | Holds |
|---|---|
| `README.md` | The rules, the contents, one line per component (an llms.txt-style index), Decisions |
| `foundations.md` | Tokens by role, light and dark, with contrast |
| 3 to 5 section pages | Components grouped by kind (for example primitives, lists and cards, sheets and bars) |
| `patterns.md` | Screen patterns and the coverage table: every board → its components |
| `tokens.json` | W3C design tokens (`$type`, `$value`, `$description`); dark values in `$extensions` |
| `registry.json` | One item per component and pattern: name, title, description, docs anchor, dependencies, tokens, variants, parameters, boards |

## One component block

The same order every time: Use / Don't, anatomy, parameters table, variants, states, tokens, built from, accessibility, boards, a code example.

## Checks

Generate the docs and both JSON files from one data script, and assert that every token a registry item names exists in `tokens.json`.
