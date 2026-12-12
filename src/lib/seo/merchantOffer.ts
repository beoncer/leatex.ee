import { absolutePageUrl } from '@/lib/site'
import { getMarket } from '@/lib/market'

/** ISO country for the active storefront market. */
export function marketCountry(): string {
  const m = getMarket()
  if (m === 'fi') return 'FI'
  if (m === 'se') return 'SE'
  if (m === 'dk') return 'DK'
  if (m === 'de') return 'DE'
  if (m === 'fr') return 'FR'
  if (m === 'at') return 'AT'
  if (m === 'nl') return 'NL'
  return 'EE'
}

/** Custom printed B2B goods — returns generally not applicable once produced. */
export function merchantReturnPolicy(country = marketCountry()) {
  return {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: country,
    returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
    merchantReturnLink: absolutePageUrl('/ostutingimused'),
  }
}

/** Free shipping from €150 ex-VAT (one address); production then transit. */
export function shippingDetails(country = marketCountry()) {
  return {
    '@type': 'OfferShippingDetails',
    shippingRate: {
      '@type': 'MonetaryAmount',
      value: '0',
      currency: 'EUR',
    },
    shippingDestination: {
      '@type': 'DefinedRegion',
      addressCountry: country,
    },
    deliveryTime: {
      '@type': 'ShippingDeliveryTime',
      handlingTime: {
        '@type': 'QuantitativeValue',
        minValue: 7,
        maxValue: 14,
        unitCode: 'DAY',
      },
      transitTime: {
        '@type': 'QuantitativeValue',
        minValue: 2,
        maxValue: 5,
        unitCode: 'DAY',
      },
    },
  }
}

/** Fields Google Merchant listings expect on every Offer. */
export function merchantOfferFields(country = marketCountry()) {
  return {
    shippingDetails: shippingDetails(country),
    hasMerchantReturnPolicy: merchantReturnPolicy(country),
  }
}
