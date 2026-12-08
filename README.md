# Surya's portfolio

A lightweight Astro portfolio with colorful light and dark themes, static HTML output, and native CSS.

## Local preview

Use Node.js 24 (24.12 or newer) and npm, as tested during the foundation phase.

```sh
npm ci
npm run dev
```

Open http://localhost:4321. Validate both themes, navigation, responsive layout and floating contact links.

```sh
npm run check
npm run build
npm run preview
```

## Content and design

- src/data/portfolio.json — edit professional content, skills, experience, projects, writing and contact links.
- src/components/ — reusable hero, section headings, tags, theme toggle and floating contact links.
- src/layouts/ — page shell and navigation.
- src/pages/ — file-based routes.
- src/styles/global.css — shared color tokens and base styles.

Before publication, verify employment dates, current role, project URLs, article attribution and contact details. LinkedIn and résumé are deliberately omitted from the dock until their URLs are supplied in portfolio.json. The AI Lab distinguishes completed experiments from future learning. No private learning repository content is published.

## Deployment

CI validates the build only. The original root index.html and style.css remain unchanged. Keep the existing Pages deployment settings until the new site is approved. Astro deployment, the blog system and optional Cloudflare previews are deferred.
