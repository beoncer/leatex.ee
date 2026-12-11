# French (fr-FR) translation brief — leatex.fr

Every translator of a Leatex file into French follows this brief.

## Sources
- **Meaning source:** Estonian original in `i18n/for-translators/<same filename>`.
- **Structure template:** Finnish version in `i18n/translations/fi/<same filename>` (already market-adapted: extra fields like `slug_fi`, `color_labels`, FI delivery wording). Mirror its exact JSON keys / Markdown block structure, replacing Finnish with French and `*_fi` fields with `*_fr`.
- **URL map (mandatory):** `i18n/translations/fr-routes.json`. Every internal link must use the French path from this map. Example: Finnish `/kangaskassit` → `/sacs-en-tissu`, `/yhteystiedot` → `/contact`, `/tietopankki/<fi-slug>` → `/base-de-connaissances/<fr-slug>` (find the ET key for the FI slug in `i18n/translations/fi-routes.json`, then look up the FR slug).
- Output goes to `i18n/translations/fr/<same filename>`.

## Business rules
- Company: **Leatex OÜ** (Estonian company). Do not invent a French entity, address, or phone.
- Contact stays: `pavel@leatex.ee`, `+37259197172`, Estonian address unchanged.
- Currency **EUR**; prices are **HT** (hors taxes / hors TVA). Keep all numerals, sizes, g/m² values, MOQ figures.
- Delivery: to **France**; free delivery from **150 € HT** to one address (same as FI/SE/DK/DE).
- Legal: Estonian law applies; disputes Harju County Court (Harju maakohus).
- Prepayment: new customers 100 %, regular customers 50 %.

## SEO priorities (most important first)
1. Titles / `seo_title` / `seoTitle`: natural French, primary keyword near the start, **≤ 60 characters** including “ | Leatex” or “– Leatex” if the source has it.
2. Meta descriptions: **140–160 characters**, keyword + concrete benefit + soft CTA (e.g. “Demander un devis”).
3. Keywords fields: real French search phrases, comma-separated, no stuffing.
4. H1/H2 and first paragraph contain the primary keyword naturally.
5. Write like a native French B2B copywriter — not literal translation. Keep facts identical. Prefer **vous** form (vouvoiement).

## Glossary (use consistently)
| Concept | French |
|---|---|
| cotton/fabric tote bag (riidest kott / kangaskassi) | sac en tissu, pl. sacs en tissu |
| cotton bag | sac en coton, pl. sacs en coton |
| paper bag with handles (paberkott) | sac en papier, pl. sacs en papier |
| kraft paper | papier kraft |
| drawstring pouch (nööriga kott / nyöripussi) | sac à cordon / pochon à cordon |
| drawstring backpack / shoe bag (sussikott / jumppapussi) | sac de sport |
| velvet pouch | pochon en velours |
| promotional bag | sac publicitaire / sac promo |
| promotional product / giveaway | objet pub / goodies |
| with logo / printed | avec logo / imprimé |
| screen printing / digital printing | sérigraphie / impression numérique |
| handle(s) | anse(s); flat / twisted / cord = plate / torsadée / corde |
| grammage | grammage (g/m²) |
| twill | twill |
| recycled | recyclé |
| quote / request a quote | devis / Demander un devis |
| Knowledge Base | Base de connaissances |
| portfolio / references | Références |
| about us | À propos |
| privacy policy | Politique de confidentialité |
| terms of sale | CGV |
| ex-VAT | HT |
| minimum order | commande minimum |

## Format rules
- Keep every key, `id`, `translationKey`, `type`, `model`, `colors` (Estonian internal keys), numbers, and `null`s exactly.
- Products: add `"slug_fr"` from fr-routes (in place of `slug_fi`); `color_labels` values in French.
- KB yaml: `slug:` = FR slug from fr-routes `knowledgeBase`; `category` unchanged; translate title, seoTitle, seoDescription, excerpt, coverImageAlt, primaryKeyword, secondaryKeywords, tags, faq, cta_label, body.
- JSON must stay valid (run `python3 -m json.tool <file> >/dev/null`).
- No accents in URLs/slugs (é→e, è→e, ç→c, ô→o); normal French characters everywhere else.
