# German (de-DE) — leatex.de

## Source pack
Translate from **`i18n/for-translators/`** (19 files, Estonian source).
Return the same filenames into this folder (`01-ui.json` … `18-email-templates.json`), same as Finnish (`translations/fi/`) and Swedish (`translations/sv/`).

Follow **`_BRIEF.md`** in this folder (glossary, SEO rules, business constants).

## Storefront decisions
- Domain: **https://www.leatex.de**
- Market env: `NEXT_PUBLIC_MARKET=de` + `NEXT_PUBLIC_SITE_URL=https://www.leatex.de`
- HTML / og locale: `de` / `de_DE`
- Knowledge Base hub: `/wissensdatenbank`
- Full Estonian → German path map: `../de-routes.json` (hubs + draft product/KB/blog slugs)
- Currency: **EUR**, prices **zzgl. MwSt.**
- Legal entity: Leatex OÜ (Estonian company)
- Delivery: Germany; free delivery from **150 € zzgl. MwSt.** (same as FI/SE/DK)

## Public hubs (ET → DE)
| ET | DE |
|---|---|
| `/tooted` | `/produkte` |
| `/riidest-kotid` | `/stofftaschen` |
| `/paberkotid` | `/papiertaschen` |
| `/nooriga-kotid` | `/kordelzugbeutel` |
| `/sussikotid` | `/turnbeutel` |
| `/teadmistebaas` | `/wissensdatenbank` |
| `/portfoolio` | `/referenzen` |
| `/meist` | `/ueber-uns` |
| `/kontakt` | `/kontakt` |
| `/blogi` | `/blog` |
| `/privaatsus` | `/datenschutz` |
| `/ostutingimused` | `/agb` |

Product / KB / blog **slugs** are drafted in `de-routes.json` (`slug_de` / KB `slug:` must match). ASCII only in URLs (ae/oe/ue/ss).

## SEO priority (same order as SE/DK)
1. `03-seo.json` — page titles/descriptions/keywords
2. `04-products.json` — names + SEO + `slug_de`
3. `02-cms-pages.json` — category/home leads
4. KB articles `12–17` + `11-kb-ui.json`
5. UI, legal, blog, email

## Status
- [x] Estonian source pack ready (`i18n/for-translators/`)
- [x] Route hubs + draft slugs (`de-routes.json`)
- [x] Translator brief (`_BRIEF.md`)
- [x] Market plumbing (`MARKET=de`) for URLs / locale
- [x] German translation returned into this folder (SEO-first)
- [x] Wired into `src/lib/market/data/de-*.json` + KB `content/teadmistebaas/de/`
- [ ] Vercel project + DNS for leatex.de
