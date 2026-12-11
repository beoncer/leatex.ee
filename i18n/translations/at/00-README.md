# Austrian German (de-AT) — leatex.at

## Source pack
Translate from **`i18n/for-translators/`** (19 files, Estonian source).
Return the same filenames into this folder (`01-ui.json` … `18-email-templates.json`), same as Finnish (`translations/fi/`), Swedish (`translations/sv/`), Danish (`translations/da/`), German (`translations/de/`), and French (`translations/fr/`).

Follow **`_BRIEF.md`** in this folder (glossary, SEO rules, business constants).

You may **start from the German pack** (`translations/de/`) and adapt for Austria — do not ship DE text that still says Germany / Deutschland delivery.

## Storefront decisions
- Domain: **https://www.leatex.at**
- Market env: `NEXT_PUBLIC_MARKET=at` + `NEXT_PUBLIC_SITE_URL=https://www.leatex.at`
- HTML / og locale: `de` / `de_AT` (content pack locale `at` when wired)
- Knowledge Base hub: `/wissensdatenbank`
- Full Estonian → AT path map: `../at-routes.json` (hubs + draft product/KB/blog slugs; currently aligned with DE)
- Currency: **EUR**, prices **zzgl. MwSt.**
- Legal entity: Leatex OÜ (Estonian company)
- Delivery: Austria; free delivery from **150 € zzgl. MwSt.** (same rule as other markets)

## Public hubs (ET → AT)
| ET | AT |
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
| `/blogi` | `/blog` (retired → KB on wire) |
| `/privaatsus` | `/datenschutz` |
| `/ostutingimused` | `/agb` |

Product / KB / blog **slugs** are drafted in `at-routes.json` (`slug_at` / KB `slug:` must match). ASCII only in URLs (ae/oe/ue/ss).

## SEO priority (same order as DE/FR)
1. `03-seo.json` — page titles/descriptions/keywords
2. `04-products.json` — names + SEO + `slug_at`
3. `02-cms-pages.json` — category/home leads
4. KB articles `12–17` + `11-kb-ui.json`
5. UI, legal, blog, email

## Status
- [x] Estonian source pack ready (`i18n/for-translators/`)
- [x] Route hubs + draft slugs (`at-routes.json`)
- [x] Translator brief (`_BRIEF.md`)
- [x] Austrian German translation returned into this folder (SEO-first: SEO, products, CMS; UI/KB/legal baseline from DE retargeted for AT)
- [x] Market plumbing (`MARKET=at`) for URLs / locale
- [x] Wired into `src/lib/market/data/at-*.json` + KB `content/teadmistebaas/at/`
- [ ] Vercel project + DNS for leatex.at
