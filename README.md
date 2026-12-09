# eLife UX Prototypes

A multi-prototype repository for UX work-in-progress designs, deployed via GitHub Pages.

**Live site:** https://elifesciences.github.io/ux-prototypes/

---

## Discoverability

This site is intentionally not indexed by search engines. Two measures are in place:

- `robots.txt` at the repo root disallows all crawlers (`Disallow: /`)
- Every page includes `<meta name="robots" content="noindex, nofollow">`

The URL is still publicly accessible if shared directly — this is by design so prototypes can be shared with stakeholders without a login wall.

---

## Prototypes

| Folder | Description | URL |
|--------|-------------|-----|
| `about-pages-2026/` | Redesigned About, Peer Review, Author Guide, and Publishing pages for the eLife journal site | [/ux-prototypes/about-pages-2026/](https://elifesciences.github.io/ux-prototypes/about-pages-2026/) |
| `about-pages-2026-v3/` | Updated versions of changes to the About page, Peer Review etc. for the journal site, including an updated homepage banner. Built from `journal-design-system`, frozen copy in `_ds/` | [/ux-prototypes/about-pages-2026-v3/](https://elifesciences.github.io/ux-prototypes/about-pages-2026-v3/) |

---

## Adding a new prototype

1. Add the prototype folder at the repo root (alongside `about-pages-2026/`)
2. Set the Astro `base` in its `astro.config.mjs`:
   ```js
   base: '/ux-prototypes/<your-folder-name>',
   ```
3. Update `.github/workflows/deploy.yml` — add a build step and a `cp -r` line in the assemble step:
   ```yaml
   - name: Build <name> prototype
     working-directory: <your-folder-name>
     run: |
       npm ci
       npm run build
   ```
   ```bash
   cp -r <your-folder-name>/dist/. _site/<your-folder-name>
   ```
4. Add a card to `index.html` at the repo root
5. Push to `main` — GitHub Actions handles the rest

---

## Running a prototype locally

```bash
cd about-pages-2026
npm install
npm run dev
```

The local dev server runs without the `/ux-prototypes/about-pages-2026` base path prefix, so all asset paths resolve correctly in dev.

---

## Deployment

Deploys automatically on push to `main` via GitHub Actions (`.github/workflows/deploy.yml`). The workflow builds each prototype, assembles them into a single `_site` directory, and deploys to GitHub Pages.
