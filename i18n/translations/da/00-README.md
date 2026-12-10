# Danish (da-DK) — leatex.dk

## Source pack
Translate from **`i18n/for-translators/`** (19 files, Estonian source).
Return the same filenames into this folder (`01-ui.json` … `18-email-templates.json`), same as Finnish (`translations/fi/`) and Swedish (`translations/sv/`).

Follow **`_BRIEF.md`** in this folder (glossary, SEO rules, business constants).

## Storefront decisions
- Domain: **https://www.leatex.dk**
- Market env: `NEXT_PUBLIC_MARKET=dk` + `NEXT_PUBLIC_SITE_URL=https://www.leatex.dk`
- HTML / og locale: `da` / `da_DK`
- Knowledge Base hub: `/vidensbank`
- Full Estonian → Danish path map: `../dk-routes.json` (hubs + draft product/KB/blog slugs)
- Currency: **EUR**, prices **ekskl. moms**
- Legal entity: Leatex OÜ (Estonian company)
- Delivery: Denmark; free delivery from **150 € ekskl. moms** (same as FI/SE)

## Public hubs (ET → DA)
| ET | DA |
|---|---|
| `/tooted` | `/produkter` |
| `/riidest-kotid` | `/stofposer` |
| `/paberkotid` | `/papirsposer` |
| `/nooriga-kotid` | `/snoreposer` |
| `/sussikotid` | `/gymnastikposer` |
| `/teadmistebaas` | `/vidensbank` |
| `/portfoolio` | `/referencer` |
| `/meist` | `/om-os` |
| `/kontakt` | `/kontakt` |
| `/blogi` | `/blog` |
| `/privaatsus` | `/privatliv` |
| `/ostutingimused` | `/salgsbetingelser` |

Product / KB / blog **slugs** are drafted in `dk-routes.json` (`slug_da` / KB `slug:` must match). ASCII only in URLs (ae/oe/aa).

## SEO priority (same order as SE)
1. `03-seo.json` — page titles/descriptions/keywords
2. `04-products.json` — names + SEO + `slug_da`
3. `02-cms-pages.json` — category/home leads
4. KB articles `12–17` + `11-kb-ui.json`
5. UI, legal, blog, email

## Status
- [x] Estonian source pack ready (`i18n/for-translators/`)
- [x] Route hubs + draft slugs (`dk-routes.json`)
- [x] Translator brief (`_BRIEF.md`)
- [x] Market plumbing (`MARKET=dk`) for URLs / locale
- [x] Danish translation returned into this folder (SEO-first)
- [x] Wired into `src/lib/market/data/dk-*.json` + KB `content/teadmistebaas/da/`
- [ ] Vercel project + DNS for leatex.dk
