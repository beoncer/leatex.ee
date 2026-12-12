import { merchantOfferFields } from '@/lib/seo/merchantOffer'

interface ItemListSchemaProps {
  name: string
  description?: string
  url: string
  items: {
    name: string
    url: string
    image?: string | string[]
    description?: string
    price?: number
    currency?: string
    sku?: string
  }[]
}

function normalizeImages(image?: string | string[]): string[] {
  if (!image) return []
  return (Array.isArray(image) ? image : [image]).filter(Boolean)
}

export default function ItemListSchema({ 
  name, 
  description, 
  url, 
  items 
}: ItemListSchemaProps) {
  const merchant = merchantOfferFields()

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    ...(description && { "description": description }),
    "url": url,
    "numberOfItems": items.length,
    "itemListElement": items.map((item, index) => {
      const images = normalizeImages(item.image)
      return {
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Product",
        "name": item.name,
        "url": item.url,
        ...(images.length ? { image: images } : {}),
        brand: { "@type": "Brand", name: "Leatex" },
        ...(item.sku ? { sku: item.sku, mpn: item.sku } : {}),
        ...(item.description && { "description": item.description }),
        ...(item.price && {
          "offers": {
            "@type": "Offer",
            "price": item.price,
            "priceCurrency": item.currency || "EUR",
            "availability": "https://schema.org/InStock",
            "url": item.url,
            "itemCondition": "https://schema.org/NewCondition",
            "seller": {
              "@type": "Organization",
              "name": "Leatex OÜ"
            },
            ...merchant,
          }
        })
      }
    }})
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(itemListSchema),
      }}
    />
  )
}
