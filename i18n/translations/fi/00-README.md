Finnish (fi-FI) translation of the Leatex pack.

## Finnish storefront decisions
- Domain: **https://www.leatex.fi**
- All internal links use Finnish URLs; full Estonian → Finnish path map in `../fi-routes.json`
- Categories: `/kangaskassit`, `/paperikassit`, `/nyoripussit` (nööriga kotid), `/jumppapussit` (sussikotid)
- Products: `slug` = Estonian DB key, `slug_fi` = Finnish URL
- Products: `colors` = Estonian internal keys (image lookup), `color_labels` = Finnish display names
- Delivery: Finland; free delivery over 150 € (alv 0 %)
- Prepayment: new clients 100 %, regular clients 50 %
- Legal: Estonian law and Harju County Court (Leatex OÜ is an Estonian company)

# Leatex translator pack (Estonian source)

**Give the translator this folder only.** It contains **19 files** with all public website text.

## Rules
1. Translate **values / body text only**. Keep keys, ids, and `translationKey` unchanged.
2. Currency stays **EUR**. Prices stay **without VAT** (ex-VAT / net).
3. Do not invent missing pages. Translate what is here.
4. Return the same 19 filenames (or the same structure) for the target language.

## File map
| File | What it is |
|---|---|
| `01-ui.json` | Menu, footer, buttons, forms, product UI |
| `02-cms-pages.json` | Homepage / Meist / Kontakt / category CMS texts |
| `03-seo.json` | Page SEO titles & descriptions |
| `04-products.json` | All 38 products (names, descriptions, SEO) |
| `05-portfolio.json` | Portfolio titles & descriptions |
| `06-guarantees.json` | Benefits / guarantees |
| `07-company-site.json` | Company + site settings text |
| `08-blog.md` | Blog posts |
| `09-legal-privacy.md` | Privacy policy |
| `10-legal-terms.md` | Terms of sale |
| `11-kb-ui.json` | Knowledge Base page labels/categories |
| `12-kb-cotton.md` | KB articles — cotton bags |
| `13-kb-paper.md` | KB articles — paper bags |
| `14-kb-printing.md` | KB articles — printing |
| `15-kb-business.md` | KB articles — business advice |
| `16-kb-drawstring-backpack.md` | KB articles — drawstring + shoe bags |
| `17-kb-environment.md` | KB articles — environment |
| `18-email-templates.json` | Enquiry / email user-facing strings |

Generated: 2026-12-06T20:20:04.917Z
