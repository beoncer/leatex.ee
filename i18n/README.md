# Leatex translation source pack (ET)

Generated: 2026-12-06T20:44:05.697Z

This pack contains **all public Estonian website text** needed to localize Leatex to other markets.

## Business constants (all markets)
- Currency: **EUR**
- Prices shown **without VAT** (ex-VAT / net)
- Keep price numerals unless a market has different commercial pricing

## Structure
- `source/et/company.json` — NAP / brand
- `source/et/cms/` — every `website_content` key (by page + flat + raw)
- `source/et/seo/` — DB SEO + code fallbacks
- `source/et/products/` — all products (38), one JSON each + index
- `source/et/portfolio/` — portfolio items
- `source/et/guarantees.json` — guarantees/benefits
- `source/et/blog/` — blog posts (JSON + Markdown)
- `source/et/knowledge-base/` — 25 articles (JSON + Markdown), categories, overview UI
- `source/et/legal/` — privacy + terms source
- `source/et/ui/` — curated UI dictionary + exhaustive extracted strings
- `source/et/email/` — enquiry/email templates
- `source/et/routes.json` — public route map
- `_manifest.json` — completeness report
- `locales/{en,fi,lv,lt,sv,de}/` — empty stubs for target markets

## How to translate
1. Copy `source/et/` → `locales/<lang>/` (or translate in place under locales).
2. Translate values only. Keep keys / ids / translationKey stable.
3. Knowledge Base: keep `translationKey` identical across locales; localize `slug`, title, body, SEO, FAQ, CTA, alt text.
4. Do not publish thin machine translations. Localize commercial/legal details per market.
5. Re-run `node scripts/build-translation-pack.mjs` after CMS/product changes, then re-diff.

## Completeness
See `_manifest.json`. Status: **OK**
