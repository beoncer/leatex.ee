# French (fr-FR) — leatex.fr

## Source pack
Translate from **`i18n/for-translators/`** (19 files, Estonian source).
Return the same filenames into this folder (`01-ui.json` … `18-email-templates.json`), same as Finnish (`translations/fi/`), Swedish (`translations/sv/`), Danish (`translations/da/`), and German (`translations/de/`).

Follow **`_BRIEF.md`** in this folder (glossary, SEO rules, business constants).

## Storefront decisions
- Domain: **https://www.leatex.fr**
- Market env: `NEXT_PUBLIC_MARKET=fr` + `NEXT_PUBLIC_SITE_URL=https://www.leatex.fr`
- HTML / og locale: `fr` / `fr_FR`
- Knowledge Base hub: `/base-de-connaissances`
- Full Estonian → French path map: `../fr-routes.json` (hubs + draft product/KB/blog slugs)
- Currency: **EUR**, prices **HT**
- Legal entity: Leatex OÜ (Estonian company)
- Delivery: France; free delivery from **150 € HT** (same as FI/SE/DK/DE)

## Public hubs (ET → FR)
| ET | FR |
|---|---|
| `/tooted` | `/produits` |
| `/riidest-kotid` | `/sacs-en-tissu` |
| `/paberkotid` | `/sacs-en-papier` |
| `/nooriga-kotid` | `/sacs-a-cordon` |
| `/sussikotid` | `/sacs-de-sport` |
| `/teadmistebaas` | `/base-de-connaissances` |
| `/portfoolio` | `/references` |
| `/meist` | `/a-propos` |
| `/kontakt` | `/contact` |
| `/blogi` | `/blog` (retired → KB on wire) |
| `/privaatsus` | `/confidentialite` |
| `/ostutingimused` | `/cgv` |

Product / KB / blog **slugs** are drafted in `fr-routes.json` (`slug_fr` / KB `slug:` must match). ASCII only in URLs (no accents).

## SEO priority (same order as DE/DK)
1. `03-seo.json` — page titles/descriptions/keywords
2. `04-products.json` — names + SEO + `slug_fr`
3. `02-cms-pages.json` — category/home leads
4. KB articles `12–17` + `11-kb-ui.json`
5. UI, legal, blog, email

## Status
- [x] Estonian source pack ready (`i18n/for-translators/`)
- [x] Route hubs + draft slugs (`fr-routes.json`)
- [x] Translator brief (`_BRIEF.md`)
- [x] French translation returned into this folder (SEO-first: SEO, products, CMS, UI, KB, legal, email)
- [x] Market plumbing (`MARKET=fr`) for URLs / locale
- [x] Wired into `src/lib/market/data/fr-*.json` + KB `content/teadmistebaas/fr/`
- [ ] Vercel project + DNS for leatex.fr

