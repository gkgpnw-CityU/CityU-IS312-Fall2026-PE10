# Griffin Gallagher: Personal Site (IS 312 PE10)

Multi-page React site with an About (home) page, a Résumé, and a Portfolio.

## Run locally

```bash
npm install
```

```bash
npm run dev
```

## Structure

- `src/pages/`: `Home.jsx` (About), `Resume.jsx`, `Portfolio.jsx`, `NotFound.jsx`
- `src/components/`: shared layout, navbar, footer, contact links, page hero
- `src/data/`: all site content (`profile.js`, `experience.js`, `projects.js`). Edit these to update text without touching components.
- `src/assets/projects/`: project images (placeholder SVGs; swap in real screenshots any time)

## Adding Substack write-ups later

Add a `link` field to a project in `src/data/projects.js` and render it in the dialog in `Portfolio.jsx`.
