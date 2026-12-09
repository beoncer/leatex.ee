# Danish (da-DK) translation brief — leatex.dk

Every translator of a Leatex file into Danish follows this brief.

## Sources
- **Meaning source:** Estonian original in `i18n/for-translators/<same filename>`.
- **Structure template:** Finnish version in `i18n/translations/fi/<same filename>` (already market-adapted: extra fields like `slug_fi`, `color_labels`, FI delivery wording). Mirror its exact JSON keys / Markdown block structure, replacing Finnish with Danish and `*_fi` fields with `*_da`.
- **URL map (mandatory):** `i18n/translations/dk-routes.json`. Every internal link must use the Danish path from this map. Example: Finnish `/kangaskassit` → `/stofposer`, `/yhteystiedot` → `/kontakt`, `/tietopankki/<fi-slug>` → `/vidensbank/<da-slug>` (find the ET key for the FI slug in `i18n/translations/fi-routes.json`, then look up the DA slug).
- Output goes to `i18n/translations/da/<same filename>`.

## Business rules
- Company: **Leatex OÜ** (Estonian company). Do not invent a Danish entity, address, or phone.
- Contact stays: `pavel@leatex.ee`, `+37259197172`, Estonian address unchanged.
- Currency **EUR**; prices are **ekskl. moms**. Keep all numerals, sizes, g/m² values, MOQ figures.
- Delivery: to **Denmark**; free delivery from **150 € ekskl. moms** to one address (same as FI/SE).
- Legal: Estonian law applies; disputes Harju County Court (Harju maakohus).
- Prepayment: new customers 100 %, regular customers 50 %.

## SEO priorities (most important first)
1. Titles / `seo_title` / `seoTitle`: natural Danish, primary keyword near the start, **≤ 60 characters** including “ | Leatex” or “– Leatex” if the source has it.
2. Meta descriptions: **140–160 characters**, keyword + concrete benefit + soft CTA (e.g. “Bed om tilbud”).
3. Keywords fields: real Danish search phrases, comma-separated, no stuffing.
4. H1/H2 and first paragraph contain the primary keyword naturally.
5. Write like a native Danish B2B copywriter — not literal translation. Keep facts identical.

## Glossary (use consistently)
| Concept | Danish |
|---|---|
| cotton/fabric tote bag (riidest kott / kangaskassi) | stofpose, pl. stofposer |
| cotton bag | bomuldspose, pl. bomuldsposer |
| paper bag with handles (paberkott) | papirspose, pl. papirsposer |
| kraft paper | kraftpapir |
| drawstring pouch (nööriga kott / nyöripussi) | snorepose, pl. snoreposer |
| drawstring backpack / shoe bag (sussikott / jumppapussi) | gymnastikpose, pl. gymnastikposer |
| velvet pouch | fløjlpose / floejlpose in body; slug: floejlposer |
| promotional bag | reklampose / profilpose |
| promotional product / giveaway | profilprodukt |
| with logo / printed | med logo / med tryk |
| screen printing / digital printing | silketryk / digitaltryk |
| handle(s) | hank(e); flat / twisted / cord = flad / snoet / snorehank |
| grammage | gramvægt (g/m²) |
| twill | twill |
| recycled | genbrugt / genanvendt |
| quote / request a quote | tilbud / Bed om tilbud |
| Knowledge Base | Vidensbank |
| portfolio / references | Referencer |
| about us | Om os |
| privacy policy | Privatlivspolitik |
| terms of sale | Salgsbetingelser |
| ex-VAT | ekskl. moms |
| minimum order | minimumsordre |

## Format rules
- Keep every key, `id`, `translationKey`, `type`, `model`, `colors` (Estonian internal keys), numbers, and `null`s exactly.
- Products: add `"slug_da"` from dk-routes (in place of `slug_fi`); `color_labels` values in Danish.
- KB yaml: `slug:` = DA slug from dk-routes `knowledgeBase`; `category` unchanged; translate title, seoTitle, seoDescription, excerpt, coverImageAlt, primaryKeyword, secondaryKeywords, tags, faq, cta_label, body.
- JSON must stay valid (run `python3 -m json.tool <file> >/dev/null`).
- No æ/ø/å in URLs/slugs (use ae/oe/aa); normal Danish characters everywhere else.
