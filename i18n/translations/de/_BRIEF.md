# German (de-DE) translation brief — leatex.de

Every translator of a Leatex file into German follows this brief.

## Sources
- **Meaning source:** Estonian original in `i18n/for-translators/<same filename>`.
- **Structure template:** Finnish version in `i18n/translations/fi/<same filename>` (already market-adapted: extra fields like `slug_fi`, `color_labels`, FI delivery wording). Mirror its exact JSON keys / Markdown block structure, replacing Finnish with German and `*_fi` fields with `*_de`.
- **URL map (mandatory):** `i18n/translations/de-routes.json`. Every internal link must use the German path from this map. Example: Finnish `/kangaskassit` → `/stofftaschen`, `/yhteystiedot` → `/kontakt`, `/tietopankki/<fi-slug>` → `/wissensdatenbank/<de-slug>` (find the ET key for the FI slug in `i18n/translations/fi-routes.json`, then look up the DE slug).
- Output goes to `i18n/translations/de/<same filename>`.

## Business rules
- Company: **Leatex OÜ** (Estonian company). Do not invent a German entity, address, or phone.
- Contact stays: `pavel@leatex.ee`, `+37259197172`, Estonian address unchanged.
- Currency **EUR**; prices are **zzgl. MwSt.** Keep all numerals, sizes, g/m² values, MOQ figures.
- Delivery: to **Germany**; free delivery from **150 € zzgl. MwSt.** to one address (same as FI/SE/DK).
- Legal: Estonian law applies; disputes Harju County Court (Harju maakohus).
- Prepayment: new customers 100 %, regular customers 50 %.

## SEO priorities (most important first)
1. Titles / `seo_title` / `seoTitle`: natural German, primary keyword near the start, **≤ 60 characters** including “ | Leatex” or “– Leatex” if the source has it.
2. Meta descriptions: **140–160 characters**, keyword + concrete benefit + soft CTA (e.g. “Angebot anfordern”).
3. Keywords fields: real German search phrases, comma-separated, no stuffing.
4. H1/H2 and first paragraph contain the primary keyword naturally.
5. Write like a native German B2B copywriter — not literal translation. Keep facts identical. Prefer **Sie** form.

## Glossary (use consistently)
| Concept | German |
|---|---|
| cotton/fabric tote bag (riidest kott / kangaskassi) | Stofftasche, pl. Stofftaschen |
| cotton bag | Baumwolltasche, pl. Baumwolltaschen |
| paper bag with handles (paberkott) | Papiertasche, pl. Papiertaschen |
| kraft paper | Kraftpapier |
| drawstring pouch (nööriga kott / nyöripussi) | Kordelzugbeutel |
| drawstring backpack / shoe bag (sussikott / jumppapussi) | Turnbeutel |
| velvet pouch | Samtbeutel |
| promotional bag | Werbetasche / Promotasche |
| promotional product / giveaway | Werbeartikel |
| with logo / printed | mit Logo / mit Druck |
| screen printing / digital printing | Siebdruck / Digitaldruck |
| handle(s) | Henkel; flat / twisted / cord = flach / gedreht / Kordelhenkel |
| grammage | Grammatur (g/m²) |
| twill | Twill |
| recycled | recycelt |
| quote / request a quote | Angebot / Angebot anfordern |
| Knowledge Base | Wissensdatenbank |
| portfolio / references | Referenzen |
| about us | Über uns |
| privacy policy | Datenschutz |
| terms of sale | AGB |
| ex-VAT | zzgl. MwSt. |
| minimum order | Mindestbestellmenge |

## Format rules
- Keep every key, `id`, `translationKey`, `type`, `model`, `colors` (Estonian internal keys), numbers, and `null`s exactly.
- Products: add `"slug_de"` from de-routes (in place of `slug_fi`); `color_labels` values in German.
- KB yaml: `slug:` = DE slug from de-routes `knowledgeBase`; `category` unchanged; translate title, seoTitle, seoDescription, excerpt, coverImageAlt, primaryKeyword, secondaryKeywords, tags, faq, cta_label, body.
- JSON must stay valid (run `python3 -m json.tool <file> >/dev/null`).
- No ä/ö/ü/ß in URLs/slugs (use ae/oe/ue/ss); normal German characters everywhere else.
