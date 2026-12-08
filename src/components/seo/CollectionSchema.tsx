import { SITE_URL } from '@/lib/site'
import { getContentLocale, isLocalizedMarket } from '@/lib/market'

interface CollectionSchemaProps {
  name: string
  description: string
  url: string
  image?: string
  numberOfItems?: number
  mainEntity?: {
    name: string
    url: string
  }[]
}

export default function CollectionSchema({
  name,
  description,
  url,
  image,
  numberOfItems,
  mainEntity = [],
}: CollectionSchemaProps) {
  const fi = isLocalizedMarket()

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'Collection',
    name,
    description,
    url,
    ...(image && {
      image: {
        '@type': 'ImageObject',
        url: image,
      },
    }),
    ...(numberOfItems && {
      numberOfItems,
    }),
    ...(mainEntity.length > 0 && {
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: mainEntity.length,
        itemListElement: mainEntity.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            name: item.name,
            url: item.url,
          },
        })),
      },
    }),
    publisher: {
      '@type': 'Organization',
      name: 'Leatex OÜ',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/logo/1753687994168-File-EU.jpg',
      },
    },
    inLanguage: getContentLocale(),
    keywords: fi
      ? `${name.toLowerCase()}, kassit, pakkaukset, painatus, Suomi`
      : `${name.toLowerCase()}, kotid, pakendid, trükk, Estonia`,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(collectionSchema),
      }}
    />
  )
}
