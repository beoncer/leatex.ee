# Teadmistebaas (Knowledge Base)

Source package: `knowledge-base/` (DEVELOPMENT_TASK, SEO_STRATEGY, CONTENT_GUIDELINES, IMAGE_PROMPTS, article drafts).

Runtime content: `content/teadmistebaas/<locale>/*.md`

## Architecture

- Client-safe helpers: `@/lib/knowledge-base`
- Server loaders / hreflang: `@/lib/knowledge-base/server`
- Package category IDs (`cotton`, `paper`, …) are normalized to UI categories and product hrefs in `mapping.ts`
- Related articles resolve by **article `id`** / `translationKey`
- FAQ and CTA render from frontmatter; embedded `## Korduma kippuv küsimus` is stripped from the body to avoid duplicates
- Cover images live in `public/knowledge-base/covers/{slug}.webp` (from `leatex-editorial-covers`)

Routes:

- `/teadmistebaas`
- `/teadmistebaas/[slug]`

## Frontmatter (package schema)

Required: `id`, `translationKey`, `slug`, `title`, `excerpt`, `seoTitle`, `seoDescription`, `category`, `author`, `status`

Common package fields: `locale` (`et-EE`), `priority` (`launch`|`later`), `featured`, `primaryKeyword`, `secondaryKeywords`, `relatedProductCategories` (`cotton`…), `relatedArticles` (ids), `faq`, `cta`, `coverImage`, `publishedAt`

## Publish workflow

1. Editorial review per `knowledge-base/CONTENT_GUIDELINES.md`
2. Replace `coverImage: null` with an approved asset + localized alt
3. Set real `publishedAt` / `updatedAt`
4. Set `status: "published"`
5. Run `npm run build`

Drafts never appear in listings, search, sitemap, or public routes (404).

## Add / translate

1. Add Markdown under `content/teadmistebaas/<locale>/`
2. Keep the same `translationKey` across locales
3. Localize slug, copy, SEO, alt text, CTA
4. Publish only complete equivalents (hreflang skips missing locales)

Market paths/domains: `src/lib/knowledge-base/i18n.ts` (`MARKETS`).

## Validate

- `npm run build`
- Confirm drafts 404 and are absent from `/sitemap.xml`
- Check JSON-LD / canonical on a published article only after review
