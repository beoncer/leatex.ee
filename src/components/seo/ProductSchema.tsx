import { absolutePageUrl, absoluteProductUrl, SITE_URL } from '@/lib/site'
import { getMarket, isLocalizedMarket, marketPick } from '@/lib/market'
import { productImageUrls } from '@/lib/productMedia'

interface ProductSchemaProps {
  product: {
    name: string
    description: string
    image_url?: string | null
    image?: string | null
    base_price: number
    slug: string
    type: string
    material?: string
    sizes?: string[]
    colors?: string[]
    model?: string | number | null
    main_color?: string | null
    color_images?: Record<string, string> | null
    size_images?: Record<string, string> | null
    additional_images?: string[] | null
    size_multipliers?: Record<string, number>
  }
  quantityMultipliers?: QuantityMultiplier[] // Optional: pass real data from database
}

interface QuantityMultiplier {
  quantity_range_start: number
  quantity_range_end: number
  multiplier: number
}

function marketCountry(): string {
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

function merchantReturnPolicy(country: string) {
  // Custom printed B2B goods — returns generally not applicable once produced.
  return {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: country,
    returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
    merchantReturnLink: absolutePageUrl('/ostutingimused'),
  }
}

function shippingDetails(country: string) {
  // Free shipping from €150 ex-VAT (one address); production then transit.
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

export default function ProductSchema({ product, quantityMultipliers }: ProductSchemaProps) {
  const productUrl = absoluteProductUrl(product.slug)
  const fi = isLocalizedMarket()
  const country = marketCountry()
  const images = productImageUrls(product)
  const sku = product.model != null && String(product.model).trim() ? String(product.model) : undefined
  const returnPolicy = merchantReturnPolicy(country)
  const shipping = shippingDetails(country)

  // Calculate lowest possible price based on quantity discounts
  const calculateLowestPrice = () => {
    // Use provided multipliers or fallback to standard ones
    const multipliers = quantityMultipliers || [
      { quantity_range_start: 1, quantity_range_end: 99, multiplier: 1.0 },
      { quantity_range_start: 100, quantity_range_end: 199, multiplier: 0.9 },
      { quantity_range_start: 200, quantity_range_end: 399, multiplier: 0.8 },
      { quantity_range_start: 400, quantity_range_end: 699, multiplier: 0.75 },
      { quantity_range_start: 700, quantity_range_end: 999, multiplier: 0.7 },
      { quantity_range_start: 1000, quantity_range_end: 1499, multiplier: 0.65 },
      { quantity_range_start: 1500, quantity_range_end: 9999, multiplier: 0.6 },
    ]

    const bestMultiplier = Math.min(...multipliers.map((m) => m.multiplier))
    const lowestPrice = product.base_price * bestMultiplier

    const offers = multipliers.map((tier) => {
      const price = product.base_price * tier.multiplier
      const discountPercent = Math.round((1 - tier.multiplier) * 100)

      return {
        '@type': 'Offer',
        price,
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
        url: productUrl,
        itemCondition: 'https://schema.org/NewCondition',
        seller: {
          '@type': 'Organization',
          name: 'Leatex OÜ',
        },
        priceSpecification: {
          '@type': 'PriceSpecification',
          price,
          priceCurrency: 'EUR',
        },
        eligibleQuantity: {
          '@type': 'QuantitativeValue',
          minValue: tier.quantity_range_start,
          maxValue: tier.quantity_range_end,
          unitCode: 'C62',
        },
        shippingDetails: shipping,
        hasMerchantReturnPolicy: returnPolicy,
        description: fi
          ? `${tier.quantity_range_start}–${tier.quantity_range_end} kpl${discountPercent > 0 ? ` (${discountPercent} % alennus)` : ''}`
          : `${tier.quantity_range_start}-${tier.quantity_range_end} tk${discountPercent > 0 ? ` (${discountPercent}% allahindlus)` : ''}`,
      }
    })

    return { lowestPrice, offers }
  }

  const { lowestPrice, offers } = calculateLowestPrice()

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    ...(images.length ? { image: images } : {}),
    brand: {
      '@type': 'Brand',
      name: 'Leatex',
    },
    ...(sku ? { sku, mpn: sku } : { identifier_exists: false }),
    manufacturer: {
      '@type': 'Organization',
      name: 'Leatex OÜ',
      url: SITE_URL,
    },
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: lowestPrice,
      highPrice: product.base_price,
      priceCurrency: 'EUR',
      offerCount: offers.length,
      offers,
      availability: 'https://schema.org/InStock',
      url: productUrl,
      seller: {
        '@type': 'Organization',
        name: 'Leatex OÜ',
      },
      shippingDetails: shipping,
      hasMerchantReturnPolicy: returnPolicy,
    },
    category: product.type,
    additionalProperty: [
      ...(product.material
        ? [
            {
              '@type': 'PropertyValue',
              name: marketPick('Materjal', 'Materiaali', 'Material', 'Materiale', 'Material', 'Matériau', 'Material', 'Materiaal'),
              value: product.material,
            },
          ]
        : []),
      ...(product.sizes
        ? [
            {
              '@type': 'PropertyValue',
              name: marketPick('Suurused', 'Koot', 'Storlekar', 'Størrelser', 'Größen', 'Tailles', 'Größen', 'Maten'),
              value: product.sizes.join(', '),
            },
          ]
        : []),
      ...(product.colors
        ? [
            {
              '@type': 'PropertyValue',
              name: marketPick('Värvid', 'Värit', 'Färger', 'Farver', 'Farben', 'Couleurs', 'Farben', 'Kleuren'),
              value: product.colors.join(', '),
            },
          ]
        : []),
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(productSchema),
      }}
    />
  )
}
