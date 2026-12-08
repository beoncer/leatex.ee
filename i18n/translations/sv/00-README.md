# Swedish (sv-SE) — leatex.se

## Status
- [x] Estonian source pack (`i18n/for-translators/`)
- [x] Swedish translation (SEO-first) in this folder
- [x] Wired into `src/lib/market/data/se-*.json`
- [x] KB articles in `content/teadmistebaas/sv/` (25)
- [ ] Vercel project + DNS for leatex.se (`NEXT_PUBLIC_MARKET=se`, `NEXT_PUBLIC_SITE_URL=https://www.leatex.se`)

## SEO priorities covered
1. Page SEO titles/descriptions/keywords (`03-seo` → `se-seo.json`)
2. 38 product names + SEO fields + `slug_sv` (`04-products` → `se-products.json`)
3. Category/CMS leads (`02-cms-pages` → `se-cms.json`)
4. Knowledge Base articles + Swedish slugs (`12–17` → `content/teadmistebaas/sv`)
5. UI chrome, legal, blog, email

## Storefront
- Domain: **https://www.leatex.se**
- Env: `NEXT_PUBLIC_MARKET=se`
- Hubs: `/produkter` `/tygpasar` `/papperspasar` `/snorpasar` `/gympapasar` `/kunskapsbank`
- Currency EUR, prices ex-VAT; free delivery from 150 € in Sweden (terms)
- Legal entity: Leatex OÜ
