import type { KnowledgeCategoryId, KnowledgeLocale } from './types'

export type KnowledgeCategory = {
  id: KnowledgeCategoryId
  label: Record<KnowledgeLocale, string>
  productHref?: string
}

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  {
    id: 'riidest-kotid',
    label: {
      et: 'Riidest kotid',
      en: 'Cotton bags',
      fi: 'Kangaskassit',
      lv: 'Auduma maisiņi',
      lt: 'Medžiaginiai maišeliai',
      sv: 'Tygpåsar',
      da: 'Stofposer',
      de: 'Stofftaschen',
      fr: 'Sacs en tissu',
    },
    productHref: '/riidest-kotid',
  },
  {
    id: 'paberkotid',
    label: {
      et: 'Paberkotid',
      en: 'Paper bags',
      fi: 'Paperikassit',
      lv: 'Papīra maisiņi',
      lt: 'Popieriniai maišeliai',
      sv: 'Papperspåsar',
      da: 'Papirsposer',
      de: 'Papiertüten',
      fr: 'Sacs en papier',
    },
    productHref: '/paberkotid',
  },
  {
    id: 'nooriga-kotid',
    label: {
      et: 'Nööriga kotid',
      en: 'Drawstring bags',
      fi: 'Nyöripussit',
      lv: 'Maisiņi ar auklu',
      lt: 'Maišeliai su virvute',
      sv: 'Dragsko-påsar',
      da: 'Snoreposer',
      de: 'Kordelzugbeutel',
      fr: 'Sacs à cordon',
    },
    productHref: '/nooriga-kotid',
  },
  {
    id: 'sussikotid',
    label: {
      et: 'Sussikotid',
      en: 'Shoe bags',
      fi: 'Jumppapussit',
      lv: 'Apavu maisiņi',
      lt: 'Batų maišeliai',
      sv: 'Skopåsar',
      da: 'Gymnastikposer',
      de: 'Turnbeutel',
      fr: 'Sacs de sport',
    },
    productHref: '/sussikotid',
  },
  {
    id: 'trykk',
    label: {
      et: 'Trükk ja personaliseerimine',
      en: 'Printing & customization',
      fi: 'Painatus',
      lv: 'Druka',
      lt: 'Spauda',
      sv: 'Tryck',
      da: 'Tryk',
      de: 'Druck',
      fr: 'Impression',
    },
  },
  {
    id: 'keskkond',
    label: {
      et: 'Keskkond ja jätkusuutlikkus',
      en: 'Sustainability',
      fi: 'Kestävyys',
      lv: 'Ilgtspēja',
      lt: 'Tvarumas',
      sv: 'Hållbarhet',
      da: 'Bæredygtighed',
      de: 'Nachhaltigkeit',
      fr: 'Durabilité',
    },
  },
  {
    id: 'ariklient',
    label: {
      et: 'Ärikliendi nõuanded',
      en: 'B2B advice',
      fi: 'B2B-vinkit',
      lv: 'B2B padomi',
      lt: 'B2B patarimai',
      sv: 'B2B-råd',
      da: 'B2B-råd',
      de: 'B2B-Tipps',
      fr: 'Conseils B2B',
    },
  },
]

export function categoryLabel(id: KnowledgeCategoryId, locale: KnowledgeLocale = 'et') {
  return KNOWLEDGE_CATEGORIES.find((c) => c.id === id)?.label[locale] || id
}
