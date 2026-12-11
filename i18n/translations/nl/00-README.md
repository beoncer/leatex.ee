# Dutch (nl-NL) — leatex.nl

## Source pack
Translate from **`i18n/for-translators/`** (19 files, Estonian source).
Return the same filenames into this folder (`01-ui.json` … `18-email-templates.json`), same as Finnish (`translations/fi/`), Swedish (`translations/sv/`), Danish (`translations/da/`), German (`translations/de/`), French (`translations/fr/`), and Austrian German (`translations/at/`).

Follow **`_BRIEF.md`** in this folder (glossary, SEO rules, business constants).

## Storefront decisions
- Domain: **https://www.leatex.nl**
- Market env: `NEXT_PUBLIC_MARKET=nl` + `NEXT_PUBLIC_SITE_URL=https://www.leatex.nl`
- HTML / og locale: `nl` / `nl_NL`
- Knowledge Base hub: `/kennisbank`
- Full Estonian → NL path map: `../nl-routes.json` (hubs + draft product/KB/blog slugs)
- Currency: **EUR**, prices **excl. BTW**
- Legal entity: Leatex OÜ (Estonian company)
- Delivery: Netherlands; free delivery from **150 € excl. BTW** (same rule as other markets)

## Public hubs (ET → NL)
| ET | NL |
|---|---|
| `/tooted` | `/producten` |
| `/riidest-kotid` | `/stoffen-tassen` |
| `/paberkotid` | `/papieren-tassen` |
| `/nooriga-kotid` | `/tassen-met-trekkoord` |
| `/sussikotid` | `/gymtassen` |
| `/teadmistebaas` | `/kennisbank` |
| `/portfoolio` | `/referenties` |
| `/meist` | `/over-ons` |
| `/kontakt` | `/contact` |
| `/blogi` | `/blog` (retired → KB on wire) |
| `/privaatsus` | `/privacy` |
| `/ostutingimused` | `/algemene-voorwaarden` |

Product / KB / blog **slugs** are drafted in `nl-routes.json` (`slug_nl` / KB `slug:` must match). ASCII only in URLs.

## SEO priority (same order as FR/AT)
1. `03-seo.json` — page titles/descriptions/keywords
2. `04-products.json` — names + SEO + `slug_nl`
3. `02-cms-pages.json` — category/home leads
4. KB articles `12–17` + `11-kb-ui.json`
5. UI, legal, blog, email

## Status
- [x] Estonian source pack ready (`i18n/for-translators/`)
- [x] Route hubs + draft slugs (`nl-routes.json`)
- [x] Translator brief (`_BRIEF.md`)
- [x] Dutch translation returned into this folder (SEO-first: SEO, products, CMS, KB, UI/legal/blog/email)
- [x] Market plumbing (`MARKET=nl`) for URLs / locale
- [x] Wired into `src/lib/market/data/nl-*.json` + KB `content/teadmistebaas/nl/`
- [ ] Vercel project + DNS for leatex.nl
