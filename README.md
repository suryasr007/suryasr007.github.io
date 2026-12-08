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

The production domain is https://iamsuryateja.dev. GitHub Actions builds and deploys only dist/ from master. The legacy root HTML/CSS is retained for rollback; it is not part of the Astro deployment.

### First deployment

1. Review and merge the production-launch PR after CI passes.
2. Verify the domain in GitHub account Settings → Pages using the TXT record GitHub supplies.
3. In repository Settings → Pages, set the build source to GitHub Actions and save the custom domain iamsuryateja.dev.
4. In Namecheap Advanced DNS, add A records for host @: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153. Add CNAME for host www pointing to suryasr007.github.io. Remove conflicting parking/redirect records for those hosts only; preserve unrelated records. Do not use wildcard DNS.
5. Run Deploy Astro to GitHub Pages from the Actions tab on master if the automatic run did not deploy.
6. After DNS validation and certificate issuance, enable Enforce HTTPS in Pages settings.
7. Check the home page, blog, RSS, sitemap, robots.txt, favicon and 404 page on the live domain.

GitHub's guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

Run local checks with npm ci, npm run check, npm run build, node scripts/check-performance.mjs, and node scripts/check-production.mjs. Real browser and Lighthouse checks remain manual. A successful artifact budget check is not a measured Lighthouse score.

## Performance and compatibility

The portfolio is static HTML with system fonts, inline SVG and native CSS. Browser-side JavaScript is limited to theme controls and pausing decorative animation outside the viewport. The intended baseline is Chrome/Edge 90+, Firefox 90+, Safari/iOS 15+ and Samsung Internet 16+. These are targets, not a certified browser matrix. Modern CSS effects have fallback declarations; reduced motion is respected. Verify on real browsers before launch.

Run `npm run build` followed by `node scripts/check-performance.mjs` to enforce a 32 KiB gzip budget for the home page and local CSS/JS assets (including inline styles and scripts), plus a 2 KiB gzip budget for external JS assets. This is an artifact-size check, not a network or Lighthouse benchmark.

## How to add a blog post

### 1. Create an article directory

Choose a unique, lowercase, hyphen-separated slug. For example:

```sh
mkdir -p src/content/blog/understanding-llm-inference/images
touch src/content/blog/understanding-llm-inference/index.md
```

```text
src/content/blog/
└── understanding-llm-inference/
    ├── index.md
    └── images/
        ├── cover.webp
        └── architecture.svg
```

The images are optional. Each article must have an `index.md` directly inside its own directory. The frontmatter slug determines its URL.

### 2. Add frontmatter and write the article

Start `index.md` with the following metadata, then write regular Markdown:

````markdown
---
title: "Understanding LLM Inference"
description: "Practical notes on how language models generate responses."
slug: understanding-llm-inference
publishedAt: 2026-12-08
category: applied-ai
tags: [python, llm, inference]
draft: true
---

Introduce the topic and explain why it matters.

## How inference works

Explain the concept using practical examples.

## Python example

```python
print("Hello, inference!")
```

## Key takeaways

- Summarize what you learned.
````

| Field | Required | Purpose |
| --- | --- | --- |
| `title` | Yes | Article headline |
| `description` | Yes | Summary used in listings and metadata |
| `slug` | Yes | Unique URL segment, e.g. `understanding-llm-inference` |
| `publishedAt` | Yes | Publication date (`YYYY-MM-DD`) |
| `category` | Yes | One category, e.g. `applied-ai` |
| `tags` | No | List of tags; defaults to an empty list |
| `draft` | No | Defaults to `true`; set to `false` to publish |
| `updatedAt` | No | Date of a later revision |
| `cover` | No | Relative path to a local cover image |
| `coverAlt` | If cover is set | Descriptive alternative text |

Use lowercase hyphenated values for slugs, categories and tags. Reuse existing topics where appropriate. Do not include `#` in frontmatter tags; the UI adds it automatically. Use `##` and `###` headings in the article body because the page already renders the title as its H1. The table of contents, reading time and syntax highlighting are generated automatically.

### 3. Add images or diagrams (optional)

Save article assets in the sibling `images/` directory and reference them relative to `index.md`:

```markdown
![Request and response flow](./images/architecture.svg)
```

For an optional cover, add these fields inside the existing frontmatter after creating the referenced file:

```yaml
cover: ./images/cover.webp
coverAlt: "Illustration of an LLM inference workflow"
```

Prefer WebP for photographs, SVG for diagrams and PNG for screenshots where necessary. Astro processes local raster images; SVG diagrams stay vector-based. Export Mermaid diagrams to SVG before embedding them. Native Mermaid code-fence rendering is not implemented, and no browser-side Mermaid runtime is loaded.

### 4. Preview the draft

```sh
npm run dev
```

Open `http://localhost:4321/blog/understanding-llm-inference/` and verify headings, code blocks, images, tags and mobile layout. Drafts and future-dated articles are visible in development, but excluded from production article routes, listings, homepage and RSS.

**Important:** Draft source files are still publicly visible when committed to this public repository. Do not commit confidential material or unpublished content you intend to keep private.

### 5. Publish

When the article is ready, set `draft: false` and ensure `publishedAt` is today or earlier. Then run:

```sh
npm run check
npm run build
node scripts/check-performance.mjs
npm run preview
```

Verify the article appears in `/blog/`, its category and tag pages, and `/rss.xml`. The latest published articles also appear on the homepage. No manual route or navigation registration is required.

Commit the article and any images on your article branch:

```sh
git add src/content/blog/understanding-llm-inference/
git commit -m "Publish article about LLM inference"
git push -u origin HEAD
```

Create a pull request and merge after CI passes. The article will be live after the Astro production deployment completes successfully.

### Reference

- Sample draft: [LLM inference experiments](src/content/blog/llm-inference-experiments/index.md)
- Frontmatter validation: [content.config.ts](src/content.config.ts)
- Blog index: `/blog/`
- Article: `/blog/<slug>/`
- Category: `/blog/category/<category>/`
- Tag: `/blog/tag/<tag>/`
- RSS: `/rss.xml` (uses the domain configured in `astro.config.mjs`)
