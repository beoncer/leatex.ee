# Swedish (sv-SE) translation brief — leatex.se

Every translator of a Leatex file into Swedish follows this brief.

## Sources
- **Meaning source:** Estonian original in `i18n/for-translators/<same filename>`.
- **Structure template:** Finnish version in `i18n/translations/fi/<same filename>` (already market-adapted: extra fields like `slug_fi`, `color_labels`, FI delivery wording). Mirror its exact JSON keys / Markdown block structure, replacing Finnish with Swedish and `*_fi` fields with `*_sv`.
- **URL map (mandatory):** `i18n/translations/se-routes.json`. Every internal link must use the Swedish path from this map. Example: Finnish `/kangaskassit` → `/tygkassar`, `/yhteystiedot` → `/kontakt`, `/tietopankki/<fi-slug>` → `/kunskapsbank/<sv-slug>` (find the ET key for the FI slug in `i18n/translations/fi-routes.json`, then look up the SV slug).
- Output goes to `i18n/translations/sv/<same filename>`.

## Business rules
- Company: **Leatex OÜ** (Estonian company). Do not invent a Swedish entity, address, or phone.
- Contact stays: `pavel@leatex.ee`, `+37259197172`, Estonian address unchanged.
- Currency **EUR**; prices are **exkl. moms**. Keep all numerals, sizes, g/m² values, MOQ figures.
- Delivery: to **Sweden**; free delivery from **150 € exkl. moms** to one address (same as FI).
- Legal: Estonian law applies; disputes Harju County Court (Harju maakohus).
- Prepayment: new customers 100 %, regular customers 50 %.

## SEO priorities (most important first)
1. Titles / `seo_title` / `seoTitle`: natural Swedish, primary keyword near the start, **≤ 60 characters** including “ | Leatex” or “– Leatex” if the source has it.
2. Meta descriptions: **140–160 characters**, keyword + concrete benefit + soft CTA (e.g. “Begär offert”).
3. Keywords fields: real Swedish search phrases, comma-separated, no stuffing.
4. H1/H2 and first paragraph contain the primary keyword naturally.
5. Write like a native Swedish B2B copywriter — not literal translation. Keep facts identical.

## Glossary (use consistently)
| Concept | Swedish |
|---|---|
| cotton/fabric tote bag (riidest kott / kangaskassi) | tygkasse, pl. tygkassar |
| cotton bag | bomullskasse, pl. bomullskassar |
| paper bag with handles (paberkott) | papperskasse, pl. papperskassar |
| kraft paper | kraftpapper |
| drawstring pouch (nööriga kott / nyöripussi) | dragskopåse, pl. dragskopåsar |
| drawstring backpack / shoe bag (sussikott / jumppapussi) | gympapåse, pl. gympapåsar |
| velvet pouch | sammetspåse |
| promotional bag | reklamkasse / profilkasse |
| promotional product / giveaway | profilprodukt |
| with logo / printed | med logga / med tryck |
| screen printing / digital printing | screentryck / digitaltryck |
| handle(s) | handtag; flat / twisted / cord handle = platt / tvinnat / snörhandtag |
| grammage | gramvikt (g/m²) |
| twill | twill |
| recycled | återvunnen / återvunnet |
| quote / request a quote | offert / Begär offert |
| Knowledge Base | Kunskapsbank |
| portfolio / references | Referenser |
| about us | Om oss |
| privacy policy | Integritetspolicy |
| terms of sale | Köpvillkor |
| ex-VAT | exkl. moms |
| minimum order | minsta beställning |

## Format rules
- Keep every key, `id`, `translationKey`, `type`, `model`, `colors` (Estonian internal keys), numbers, and `null`s exactly.
- Products: add `"slug_sv"` from se-routes (in place of `slug_fi`); `color_labels` values in Swedish.
- KB yaml: `slug:` = SV slug from se-routes `knowledgeBase`; `category` unchanged; translate title, seoTitle, seoDescription, excerpt, coverImageAlt, primaryKeyword, secondaryKeywords, tags, faq, cta_label, body.
- JSON must stay valid (run `python3 -m json.tool <file> >/dev/null`).
- No å/ä/ö in URLs/slugs; normal Swedish characters everywhere else.
