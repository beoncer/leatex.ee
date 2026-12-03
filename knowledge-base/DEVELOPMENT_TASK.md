# Cursor task: Leatex Knowledge Base

Rebuild context: Leatex.ee is a B2B custom printed bag and packaging supplier. Four categories: Riidest kotid, Paberkotid, Nööriga kotid, Sussikotid (cotton gym sacks with rope shoulder straps, not conventional backpacks). Estonia first; future country domains or locale paths. Build a reusable evergreen knowledge base using the 25 supplied Estonian drafts.

## Implementation
Inspect repository, routing, framework, design tokens, existing SEO, analytics and quote flow first. Provide plan then implement without unrelated refactors. Prefer repository Markdown with validated front matter unless existing CMS is suitable. Import articles from articles/et; preserve stable IDs and translation keys. Centralize market domains, locales, category route mapping and localized labels. Resolve related links by IDs.

Create /teadmistebaas and /teadmistebaas/[slug] or equivalent existing routing. Overview: compact hero, featured cards, search, category filters, crawlable pagination, quote CTA. Article: breadcrumb, H1, excerpt, cover, real publication dates, reading time, generated TOC, semantic content, product links, FAQ, related articles and contextual quote CTA. Avoid rendering excerpt or FAQ twice. Use existing header/footer, red accents, navy text, warm neutral backgrounds, rounded cards, responsive 3/2/1 grid. Add homepage featured articles and relevant guides on product pages; add nav/footer links when launch content is ready.

## SEO
Server render or statically generate primary content and links. Unique title, description, canonical, Open Graph, language, Article and BreadcrumbList JSON-LD with truthful data. Published only in sitemap and listings; drafts return 404 publicly. Search/filter combinations not indexable; pagination crawlable with appropriate self canonicals. Stable slugs and permanent redirects for changes. Hreflang reciprocal and self references only for published equivalent translations; cross-domain support, no indexable untranslated fallback. Product pages target transactions; guides target questions. See SEO_STRATEGY.md.

## Content and assets
Import all 25 drafts. Ten marked launch priority. Do not publish automatically: verify business claims, editorial quality, sources, images and metadata first. IMAGE_PROMPTS.md supplies briefs, not actual images. CONTENT_GUIDELINES.md describes review. No fabricated dates or author credentials. Use approved images with responsive sizes, dimensions and descriptive alt text.

## Conversion, quality and testing
Reuse quote flow; attribute article ID/category/locale using existing consent-aware analytics. Track article views, product clicks, quote starts/submissions. Keyboard access, focus, contrast, semantic headings, accessible search and filters. Optimize LCP/INP/CLS (targets 2.5s/200ms/0.1). Test routes, draft exclusion, metadata, sitemap, JSON-LD, related links, mobile layouts, quote flow, locale mapping, lint/types/build. Document how to add, review, publish, translate and redirect articles. Report changes, tests and blockers.

Acceptance: reusable content-driven pages, no broken existing features, correct SEO output for published articles, no public drafts, responsive accessible design and passing production build.
