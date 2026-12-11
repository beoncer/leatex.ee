# Austrian German (de-AT) translation brief — leatex.at

Every translator of a Leatex file into Austrian German follows this brief.

## Sources
- **Meaning source:** Estonian original in `i18n/for-translators/<same filename>`.
- **Structure template:** Finnish version in `i18n/translations/fi/<same filename>` (market-adapted fields like `slug_fi`, `color_labels`). Mirror its exact JSON keys / Markdown block structure, replacing Finnish with Austrian German and `*_fi` fields with `*_at`.
- **Recommended starting copy:** German (`i18n/translations/de/<same filename>`) — same language family. **Do not paste DE unchanged:** retarget for Austria (delivery, geo SEO, local B2B phrasing).
- **URL map (mandatory):** `i18n/translations/at-routes.json`. Every internal link must use the path from this map. Example: `/stofftaschen`, `/kontakt`, `/wissensdatenbank/<at-slug>` (slugs currently match DE drafts; change only with SEO review).
- Output goes to `i18n/translations/at/<same filename>`.

## Business rules
- Company: **Leatex OÜ** (Estonian company). Do not invent an Austrian entity, address, or phone.
- Contact stays: `pavel@leatex.ee`, `+37259197172`, Estonian address unchanged.
- Currency **EUR**; prices are **zzgl. MwSt.** Keep all numerals, sizes, g/m² values, MOQ figures.
- Delivery: to **Austria**; free delivery from **150 € zzgl. MwSt.** to one address (same commercial rule as FI/SE/DK/DE/FR).
- Legal: Estonian law applies; disputes Harju County Court (Harju maakohus).
- Prepayment: new customers 100 %, regular customers 50 %.

## SEO priorities (most important first)
1. Titles / `seo_title` / `seoTitle`: natural German for Austria, primary keyword near the start, **≤ 60 characters** including “ | Leatex” or “– Leatex” if the source has it. Prefer Austrian geo where natural (e.g. Österreich) — do not force “Deutschland”.
2. Meta descriptions: **140–160 characters**, keyword + concrete benefit + soft CTA (e.g. “Angebot anfordern”).
3. Keywords fields: real Austrian/German search phrases, comma-separated, no stuffing.
4. H1/H2 and first paragraph contain the primary keyword naturally.
5. Write like a native Austrian B2B copywriter — not literal ET→DE machine translation. Keep facts identical. Prefer **Sie** form.

## Glossary (use consistently)
| Concept | Austrian German (same as DE B2B) |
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

Notes:
- Prefer standard B2B terms above. Avoid colloquial **Sackerl** in product UI/SEO unless a specific keyword review asks for it.
- Spelling: follow Austrian conventions where they differ from DE-DE (e.g. **Gasse**, **Jänner** only if date copy appears; product copy usually matches DE).

## Format rules
- Keep every key, `id`, `translationKey`, `type`, `model`, `colors` (Estonian internal keys), numbers, and `null`s exactly.
- Products: add `"slug_at"` from at-routes (in place of `slug_fi`); `color_labels` values in German.
- KB yaml: `slug:` = AT slug from at-routes `knowledgeBase`; `locale:` will be `at` at wire time; `category` unchanged; translate title, seoTitle, seoDescription, excerpt, coverImageAlt, primaryKeyword, secondaryKeywords, tags, faq, cta_label, body.
- JSON must stay valid (run `python3 -m json.tool <file> >/dev/null`).
- No ä/ö/ü/ß in URLs/slugs (use ae/oe/ue/ss); normal German characters everywhere else.
