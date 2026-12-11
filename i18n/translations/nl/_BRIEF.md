# Dutch (nl-NL) translation brief — leatex.nl

Every translator of a Leatex file into Dutch follows this brief.

## Sources
- **Meaning source:** Estonian original in `i18n/for-translators/<same filename>`.
- **Structure template:** Finnish version in `i18n/translations/fi/<same filename>` (market-adapted fields like `slug_fi`, `color_labels`). Mirror its exact JSON keys / Markdown block structure, replacing Finnish with Dutch and `*_fi` fields with `*_nl`.
- **URL map (mandatory):** `i18n/translations/nl-routes.json`. Every internal link must use the Dutch path from this map. Example: `/stoffen-tassen`, `/contact`, `/kennisbank/<nl-slug>` (find the ET key in `fi-routes.json` / source, then look up the NL slug).
- Output goes to `i18n/translations/nl/<same filename>`.

## Business rules
- Company: **Leatex OÜ** (Estonian company). Do not invent a Dutch entity, address, or phone.
- Contact stays: `pavel@leatex.ee`, `+37259197172`, Estonian address unchanged.
- Currency **EUR**; prices are **excl. BTW**. Keep all numerals, sizes, g/m² values, MOQ figures.
- Delivery: to the **Netherlands**; free delivery from **150 € excl. BTW** to one address (same commercial rule as FI/SE/DK/DE/FR/AT).
- Legal: Estonian law applies; disputes Harju County Court (Harju maakohus).
- Prepayment: new customers 100 %, regular customers 50 %.

## SEO priorities (most important first)
1. Titles / `seo_title` / `seoTitle`: natural Dutch, primary keyword near the start, **≤ 60 characters** including “ | Leatex” or “– Leatex” if the source has it. Prefer Netherlands geo where natural (e.g. Nederland) — do not force other countries.
2. Meta descriptions: **140–160 characters**, keyword + concrete benefit + soft CTA (e.g. “Offerte aanvragen”).
3. Keywords fields: real Dutch search phrases, comma-separated, no stuffing.
4. H1/H2 and first paragraph contain the primary keyword naturally.
5. Write like a native Dutch B2B copywriter — not literal translation. Keep facts identical. Prefer **u** form (formal).

## Glossary (use consistently)
| Concept | Dutch |
|---|---|
| cotton/fabric tote bag (riidest kott / kangaskassi) | stoffen tas, pl. stoffen tassen |
| cotton bag | katoenen tas, pl. katoenen tassen |
| paper bag with handles (paberkott) | papieren tas, pl. papieren tassen |
| kraft paper | kraftpapier |
| drawstring pouch (nööriga kott / nyöripussi) | tas met trekkoord / trekkoordtas |
| drawstring backpack / shoe bag (sussikott / jumppapussi) | gymtas |
| velvet pouch | fluwelen zakje |
| promotional bag | promotietas / reclame tas |
| promotional product / giveaway | relatiegeschenk / giveaway |
| with logo / printed | met logo / bedrukt |
| screen printing / digital printing | zeefdruk / digitaal drukken |
| handle(s) | hengsel(s); flat / twisted / cord = plat / gedraaid / koordhengsel |
| grammage | gramgewicht (g/m²) |
| twill | twill |
| recycled | gerecycled |
| quote / request a quote | offerte / Offerte aanvragen |
| Knowledge Base | Kennisbank |
| portfolio / references | Referenties |
| about us | Over ons |
| privacy policy | Privacy |
| terms of sale | Algemene voorwaarden |
| ex-VAT | excl. BTW |
| minimum order | minimale bestelhoeveelheid |

## Format rules
- Keep every key, `id`, `translationKey`, `type`, `model`, `colors` (Estonian internal keys), numbers, and `null`s exactly.
- Products: add `"slug_nl"` from nl-routes (in place of `slug_fi`); `color_labels` values in Dutch.
- KB yaml: `slug:` = NL slug from nl-routes `knowledgeBase`; `locale:` will be `nl` at wire time; `category` unchanged; translate title, seoTitle, seoDescription, excerpt, coverImageAlt, primaryKeyword, secondaryKeywords, tags, faq, cta_label, body.
- JSON must stay valid (run `python3 -m json.tool <file> >/dev/null`).
- ASCII only in URLs/slugs (no diacritics); normal Dutch characters everywhere else.
