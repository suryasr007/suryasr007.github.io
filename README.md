# Surya's portfolio

Astro static-site foundation. The existing root index.html and style.css are intentionally retained so the current GitHub Pages site is not replaced during development.

## Local preview

Use Node.js 22 (22.12 or newer) and npm.

```sh
npm install
npm run dev
```

Open http://localhost:4321. Try the light/dark theme button and resize the browser.

```sh
npm run check
npm run build
npm run preview
```

Astro builds into dist/. The source lives under src/; the old root HTML/CSS is independent of the Astro preview.

## Structure

- src/pages/ — file-based routes
- src/layouts/ — shared page layout
- src/components/ — reusable UI
- src/styles/ — shared design tokens
- .github/workflows/astro-ci.yml — type and build validation

## Deployment

CI validates builds only. It does not publish the Astro output. Keep the existing Pages settings until the full portfolio is reviewed. A later PR will configure production Pages deployment. Cloudflare preview integration is optional and deferred.

The initial foundation does not yet contain the complete portfolio, blog, or final professional links. A package lockfile should be generated with npm install and committed after dependency resolution; CI uses npm ci when it is present.
