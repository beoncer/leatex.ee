interface ItemListSchemaProps {
  name: string
  description?: string
  url: string
  items: {
    name: string
    url: string
    image?: string
    description?: string
    price?: number
    currency?: string
  }[]
}

export default function ItemListSchema({ 
  name, 
  description, 
  url, 
  items 
}: ItemListSchemaProps) {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    ...(description && { "description": description }),
    "url": url,
    "numberOfItems": items.length,
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Product",
        "name": item.name,
        "url": item.url,
        ...(item.image && {
          "image": {
            "@type": "ImageObject",
            "url": item.image
          }
        }),
        ...(item.description && { "description": item.description }),
        ...(item.price && {
          "offers": {
            "@type": "Offer",
            "price": item.price,
            "priceCurrency": item.currency || "EUR",
            "availability": "https://schema.org/InStock",
            "seller": {
              "@type": "Organization",
              "name": "Leatex OÜ"
            }
          }
        })
      }
    }))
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
