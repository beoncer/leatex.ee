interface ProductSchemaProps {
  product: {
    name: string
    description: string
    image_url?: string
    base_price: number
    slug: string
    type: string
    material?: string
    sizes?: string[]
    colors?: string[]
    size_multipliers?: Record<string, number>
  }
  quantityMultipliers?: QuantityMultiplier[] // Optional: pass real data from database
}

interface QuantityMultiplier {
  quantity_range_start: number
  quantity_range_end: number
  multiplier: number
}

export default function ProductSchema({ product, quantityMultipliers }: ProductSchemaProps) {
  // Calculate lowest possible price based on quantity discounts
  const calculateLowestPrice = () => {
    // Use provided multipliers or fallback to standard ones
    const multipliers = quantityMultipliers || [
      { quantity_range_start: 1, quantity_range_end: 99, multiplier: 1.00 },      // No discount
      { quantity_range_start: 100, quantity_range_end: 199, multiplier: 0.90 },    // 10% discount
      { quantity_range_start: 200, quantity_range_end: 399, multiplier: 0.80 },   // 20% discount
      { quantity_range_start: 400, quantity_range_end: 699, multiplier: 0.75 },   // 25% discount
      { quantity_range_start: 700, quantity_range_end: 999, multiplier: 0.70 },  // 30% discount
      { quantity_range_start: 1000, quantity_range_end: 1499, multiplier: 0.65 }, // 35% discount
      { quantity_range_start: 1500, quantity_range_end: 9999, multiplier: 0.60 } // 40% discount
    ]

    // Find the best discount multiplier (lowest multiplier = best price)
    const bestMultiplier = Math.min(...multipliers.map(m => m.multiplier))
    const lowestPrice = product.base_price * bestMultiplier

    // Create offers for different quantity tiers to show price progression
    const offers = multipliers.map(tier => {
      const price = product.base_price * tier.multiplier
      const discountPercent = Math.round((1 - tier.multiplier) * 100)
      
      return {
        "@type": "Offer",
        "price": price,
        "priceCurrency": "EUR",
        "availability": "https://schema.org/InStock",
        "url": `https://www.leatex.ee/tooted/${product.slug}`,
        "itemCondition": "https://schema.org/NewCondition",
        "seller": {
          "@type": "Organization",
          "name": "Leatex OÜ"
        },
        "priceSpecification": {
          "@type": "PriceSpecification",
          "price": price,
          "priceCurrency": "EUR"
        },
        "eligibleQuantity": {
          "@type": "QuantitativeValue",
          "minValue": tier.quantity_range_start,
          "maxValue": tier.quantity_range_end,
          "unitCode": "C62" // Unit code for "piece"
        },
        "description": `${tier.quantity_range_start}-${tier.quantity_range_end} tk${discountPercent > 0 ? ` (${discountPercent}% allahindlus)` : ''}`
      }
    })

    return { lowestPrice, offers }
  }

  const { lowestPrice, offers } = calculateLowestPrice()

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "image": product.image_url ? [
      `https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/products/${product.image_url.replace('products/', '')}`
    ] : [],
    "brand": {
      "@type": "Brand",
      "name": "Leatex"
    },
    "manufacturer": {
      "@type": "Organization",
      "name": "Leatex OÜ",
      "url": "https://www.leatex.ee"
    },
    // Primary offer with lowest price for Google's price aggregation
    "offers": {
      "@type": "AggregateOffer",
      "lowPrice": lowestPrice,
      "highPrice": product.base_price,
      "priceCurrency": "EUR",
      "offerCount": offers.length,
      "offers": offers,
      "availability": "https://schema.org/InStock",
      "url": `https://www.leatex.ee/tooted/${product.slug}`,
      "seller": {
        "@type": "Organization",
        "name": "Leatex OÜ"
      }
    },
    "category": product.type,
    "additionalProperty": [
      ...(product.material ? [{
        "@type": "PropertyValue",
        "name": "Materjal",
        "value": product.material
      }] : []),
      ...(product.sizes ? [{
        "@type": "PropertyValue",
        "name": "Suurused",
        "value": product.sizes.join(", ")
      }] : []),
      ...(product.colors ? [{
        "@type": "PropertyValue",
        "name": "Värvid",
        "value": product.colors.join(", ")
      }] : [])
    ]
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
