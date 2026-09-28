# Own Your Impact — Design Token Style Guide

Single brand, single mode. Tokens pulled from the `styles.css` of the `26.03-own-your-impact-prototype` project. No dark theme — the source prototype doesn't have one.

## Folder layout

```
own-your-impact/
  tokens/
    primitives.json        raw values — no aliases, no modes
    semantic.light.json    role aliases → primitives
  build.js                 dependency-free build script
  site/                    generated output — never hand-edit
CLAUDE.md
```

## Token format (DTCG)

Same convention as `pathways/`: every token has `$value` and `$type`, aliases use `{color.name}` references.

## Source of truth

Colours, heading scale, and the two components (primary button, heading + underline rule) were extracted directly from `styles.css` in the own-your-impact-prototype project:

- `h2` — 26px / 600 / `#083D87` / line-height 1.5
- `h3` — 22px / 600 / `#212121` / line-height 1.56
- `.btn-primary` — pill button, `#083D87` background, circular arrow accent in `#2994D2`, hover `#1881BE`
- `.benefits-heading` pattern — centred `h2` above a 120×4px rule in `#2994D2` (captured here as the "heading with rule" component)

## Build

```bash
cd own-your-impact && node build.js
```

Reads `./tokens/*.json`, writes `./site/tokens.css` and `./site/index.html`. Never hand-edit the generated files.
