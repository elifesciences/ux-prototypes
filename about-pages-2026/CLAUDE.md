# eLife Journal — About Pages Prototype

Working folder for the eLife journal UX prototype — focused on the homepage, about section, and publish-with-eLife pages.

---

## Project structure

```
26.10-about-pages/
├── _prototype/          ← Astro project (you are here)
│   ├── src/
│   │   ├── components/  ← Shared components (Nav.astro, etc.)
│   │   ├── layouts/     ← BaseLayout.astro
│   │   └── pages/       ← File-based routing
│   ├── public/
│   │   ├── assets/      ← Static assets (SVGs, images)
│   │   └── styles/
│   │       └── tokens.css  ← Design tokens — source of truth for colour, type, spacing
│   ├── astro.config.mjs
│   └── package.json
└── _style-guides/       ← Reference only — do not copy values into this prototype
```

---

## Running locally

```bash
cd ~/Documents/product/2025-2026/26.10-about-pages/_prototype
npm run dev
```

Opens at `http://localhost:4321`. Live-reloads on save.

---

## Pages

| Route | File | Status |
|---|---|---|
| `/` | `src/pages/index.astro` | Nav + hero + subject picker |
| `/about` | `src/pages/about/index.astro` | Shell |
| `/about/peer-review` | `src/pages/about/peer-review.astro` | Shell |
| `/about/why-publish-with-elife` | `src/pages/about/why-publish-with-elife.astro` | Shell |
| `/publish-with-elife` | `src/pages/publish-with-elife.astro` | Shell |
| `/author-guide` | `src/pages/author-guide.astro` | Shell |

Working links: `/` (home), `/about`, `/publish-with-elife`. All others are nav placeholders.

---

## Design tokens

`public/styles/tokens.css` is the source of truth for all colour, typography, and spacing values. These are derived fresh from the Figma designs for this project — do not copy values from `_style-guides/` unless Chris explicitly says to.

If a Figma design shows a value that doesn't have a matching token, flag it and ask before adding one or using a raw value.

---

## Pending assets

- **eLife logo** — `public/assets/elife-logo-sm.png` (216×74px PNG lockup). Referenced in `Nav.astro` at 108×37px display size.
- **Hero illustration** — dots-and-dashes SVG to be provided by Chris. Slot into `index.astro` where `HERO_ILLUSTRATION` is defined.

---

## Figma workflow

- Always wait for Chris to share a Figma design before building any component or page section.
- Use `get_design_context` only. Do not fall back to `get_screenshot` if it fails — stop and say so.
- Treat Figma output as a reference to adapt to Astro + CSS custom properties, not code to paste verbatim.
- If a design value has no matching token, flag it explicitly before inventing one.

### Structure and spacing fidelity

When translating a Figma design to HTML/CSS, **always preserve the nesting structure exactly**. Figma components often use multiple nested containers with different `gap` and `padding` values — collapsing them into a single flat flex column loses that intentional spacing.

Specifically:
- Read the generated code from `get_design_context` carefully for nested `flex-col` or `flex-row` divs, each with their own `gap`.
- A common pattern: an outer container with a large `gap` (e.g. 48px) holds a text group and a button as siblings; the inner text group has a smaller `gap` (e.g. 24px) between heading and body. Never flatten these into one element.
- Always check `pt-[Npx]` / `padding-top` on the content container — sections often have a top padding that is separate from the section's own border/padding.
- Before writing any CSS, map out the container hierarchy and its gap/padding values from the Figma output, then build that hierarchy in HTML.
- If in doubt about spacing, run `get_design_context` on the specific content node (not just the section wrapper) to get the exact values.

---

## Icons

Before using any icon, ask Chris to provide an SVG. Save it to `public/assets/` and reference it from there. Do not inline SVG markup in component files.

---

## Deployment (not yet set up)

Will deploy to GitHub Pages under the `elifesciences` org. Repo name TBD. When ready:

```bash
cd ~/Documents/product/2025-2026/26.10-about-pages/_prototype
npm run build   # outputs to dist/
```

A GitHub Actions workflow will be added at that point. Do not push anything to a repo until Chris says to.

---

## Chris's preferences

**Always provide terminal commands, not GitHub UI instructions.**

Use this commit-and-push pattern when a repo is set up:
```bash
cd ~/Documents/product/2025-2026/26.10-about-pages/_prototype
git add <file(s)>
git commit -m "Description of change"
git push origin main
```

One command per step. For file edits, write the full content — no "open this in an editor" instructions.

---

## Session behaviour

If a task is taking more than 4 minutes, stop and report back:
- What the task was
- What was being investigated
- Why it's taking longer than expected
- What Chris can do to help move it forward
