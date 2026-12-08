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

Before publication, verify employment dates, current role, project URLs, article attribution and contact details. The résumé link is omitted until a verified URL is supplied in portfolio.json. The AI Lab distinguishes completed experiments from future learning. No private learning repository content is published.

## Deployment

CI validates the build only. The original root index.html and style.css remain unchanged. Keep the existing Pages deployment settings until the new site is approved. Astro deployment and optional Cloudflare previews are deferred.

## Performance and compatibility

The portfolio is static HTML with system fonts, inline SVG and native CSS. Browser-side JavaScript is limited to theme controls and pausing decorative animation outside the viewport. The intended baseline is Chrome/Edge 90+, Firefox 90+, Safari/iOS 15+ and Samsung Internet 16+. These are targets, not a certified browser matrix. Modern CSS effects have fallback declarations; reduced motion is respected. Verify on real browsers before launch.

Run `npm run build` followed by `node scripts/check-performance.mjs` to enforce a 32 KiB gzip budget for the home page and local CSS/JS assets (including inline styles and scripts), plus a 2 KiB gzip budget for external JS assets. This is an artifact-size check, not a network or Lighthouse benchmark.

## Publishing articles

Create src/content/blog/<slug>/index.md and place images in a sibling images/ directory. Use the included draft as a template. Frontmatter requires title, description, slug, publishedAt, category; tags are optional. Use lowercase hyphenated slugs, tags and categories. Set draft: false only after review. Drafts and future-dated posts are excluded from production routes, homepage and RSS. Draft source files are still visible in this public repository; do not include confidential material.

Use relative Markdown image links, and optional cover: ./images/cover.webp with coverAlt: "Descriptive alt text". Astro processes local raster images; SVG diagrams remain vector images. Code fences are highlighted at build time. Reading time is an estimate at 200 words/minute. Browse /blog/, /blog/category/<category>/, /blog/tag/<tag>/ and /rss.xml.

Mermaid authoring: export diagrams to SVG using Mermaid CLI or an editor before committing, then embed the local SVG in Markdown. This deliberately avoids a browser-side Mermaid runtime and keeps the lockfile unchanged. Native Mermaid fence rendering is not implemented yet.

The RSS domain uses Astro's site setting; change that to the custom domain during production deployment.
