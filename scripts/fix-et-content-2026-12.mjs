/**
 * One-off Estonian content corrections (products + CMS) found during FI localization.
 * Dry run: node scripts/fix-et-content-2026-12.mjs
 * Apply:   node scripts/fix-et-content-2026-12.mjs --apply
 */
import { createClient } from '@supabase/supabase-js'
import { config as loadEnv } from 'dotenv'

loadEnv({ path: '.env.local' })

const APPLY = process.argv.includes('--apply')
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

const PRODUCT_FIXES = {
  'velvet-kotid': {
    description: [['Saadaval viies elegantsetes toonis', 'Saadaval neljas elegantses toonis']],
    seo_description: [['Saadaval viies värvitoonis', 'Saadaval neljas värvitoonis']],
  },
  'riidest-kotide-muuk': {
    description: [['saadaval kaheksas värvitoonis', 'saadaval üheksas värvitoonis']],
    seo_title: [['– 8 tooni', '– 9 tooni']],
    seo_description: [['8 eri värvitoonis', '9 eri värvitoonis']],
    seo_keywords: [['kandekotid 8 värvi', 'kandekotid 9 värvi']],
  },
  'varviliste-sangadega-puuvillased-kotid': {
    description: [
      ['ja mustade (või muude tumedate) sangadega', 'ja värviliste sangadega (must, tumesinine, punane, kuninglik sinine)'],
      ['Saadaval kolmes erinevas värvikombinatsioonis', 'Saadaval neljas erinevas värvikombinatsioonis'],
    ],
    seo_description: [
      ['ja mustade sangadega', 'ja värviliste sangadega'],
      ['Saadaval 3 värvitoonis', 'Saadaval 4 sangatoonis'],
    ],
  },
  'laiad-kandekotidd': {
    seo_description: [['mõõtudega 60×40+16 cm', 'mõõtudega 42×38+10+10 cm']],
    seo_keywords: [['60x40 kott', '42x38 kott']],
  },
  'soodsad-paberkotid': {
    description: [['(24×10×34 cm)', '(24×10×32 cm)']],
  },
  'puuvillasest-riidest-kotid': {
    description: [['täiusliku trükikotI', 'täiusliku trükikoti']],
    seo_description: [['tumesinine, kuninglik sinine)', 'tumesinine, punane)']],
  },
}

const PREPAY_FAQ_OLD =
  'Tavaliselt nõuame 100% ettemaksu tellimuse kinnitamisel. Suurematel tellimustel võime pakkuda paindlikumaid maksetingimusi.'
const PREPAY_FAQ_NEW =
  'Uutelt klientidelt nõuame 100% ettemaksu tellimuse kinnitamisel, püsiklientidelt 50%. Suuremate tellimuste puhul võime pakkuda paindlikumaid maksetingimusi.'

const CMS_FIXES = {
  ordering_faq_3_answer: [[PREPAY_FAQ_OLD, PREPAY_FAQ_NEW]],
  ostutingimused_page_content: [
    ['- Ettemakse: 50% tellimuse kinnitamisel', '- Ettemakse: uutele klientidele 100% tellimuse kinnitamisel, püsiklientidele 50%'],
  ],
}

function applyPairs(label, value, pairs) {
  let next = value ?? ''
  for (const [from, to] of pairs) {
    if (next.includes(to) && !next.includes(from)) {
      console.log(`  = ${label}: already fixed`)
      continue
    }
    if (!next.includes(from)) throw new Error(`${label}: expected text not found: "${from}"`)
    next = next.split(from).join(to)
    console.log(`  ~ ${label}: "${from}" → "${to}"`)
  }
  return next
}

async function main() {
  console.log(APPLY ? 'APPLY mode' : 'DRY RUN (pass --apply to write)')

  for (const [slug, fields] of Object.entries(PRODUCT_FIXES)) {
    const { data, error } = await supabase.from('products').select('*').eq('slug', slug).single()
    if (error) throw new Error(`${slug}: ${error.message}`)
    console.log(`product ${slug}`)
    const update = {}
    for (const [field, pairs] of Object.entries(fields)) {
      const next = applyPairs(field, data[field], pairs)
      if (next !== data[field]) update[field] = next
    }
    if (APPLY && Object.keys(update).length) {
      const { error: upErr } = await supabase.from('products').update(update).eq('id', data.id)
      if (upErr) throw new Error(`${slug} update: ${upErr.message}`)
    }
  }

  for (const [key, pairs] of Object.entries(CMS_FIXES)) {
    const { data, error } = await supabase.from('website_content').select('id,key,value').eq('key', key)
    if (error) throw new Error(`${key}: ${error.message}`)
    if (!data?.length) throw new Error(`${key}: row not found`)
    for (const row of data) {
      console.log(`cms ${key} (${row.id})`)
      const next = applyPairs(key, row.value, pairs)
      if (APPLY && next !== row.value) {
        const { error: upErr } = await supabase.from('website_content').update({ value: next }).eq('id', row.id)
        if (upErr) throw new Error(`${key} update: ${upErr.message}`)
      }
    }
  }

  console.log(APPLY ? 'Done.' : 'Dry run OK.')
}

main().catch((err) => {
  console.error(err.message)
  process.exit(1)
})
