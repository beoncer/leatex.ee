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
- `locales/{en,fi,lv,lt,sv,da,de,fr,at,nl}/` — stubs / handoff notes for target markets

## How to translate
1. Prefer the flat handoff: **`i18n/for-translators/`** (19 files) — same pack for FI, SE/SV, DK/DA, DE, FR, AT, NL.
2. Translator returns files into `i18n/translations/<lang>/` (see `translations/fi/`, `sv/`, `da/`, `de/`, `fr/`, `at/`, `nl/`).
3. Translate values only. Keep keys / ids / translationKey stable.
4. Knowledge Base: keep `translationKey` identical across locales; localize `slug`, title, body, SEO, FAQ, CTA, alt text.
5. Do not publish thin machine translations. Localize commercial/legal details per market.
6. Re-run `node scripts/build-translation-pack.mjs` after CMS/product changes, then re-diff.

## Markets
| Domain | Env | Translation return |
|---|---|---|
| leatex.ee | `MARKET=et` (default) | source |
| leatex.fi | `NEXT_PUBLIC_MARKET=fi` | `translations/fi/` (done) |
| leatex.se | `NEXT_PUBLIC_MARKET=se` | `translations/sv/` (done) |
| leatex.dk | `NEXT_PUBLIC_MARKET=dk` | `translations/da/` (wired) |
| leatex.de | `NEXT_PUBLIC_MARKET=de` | `translations/de/` (wired) |
| leatex.fr | `NEXT_PUBLIC_MARKET=fr` | `translations/fr/` (wired) |
| leatex.at | `NEXT_PUBLIC_MARKET=at` | `translations/at/` (wired) |
| leatex.nl | `NEXT_PUBLIC_MARKET=nl` | `translations/nl/` (wired) |

## Completeness
See `_manifest.json`. Status: **OK**
