import { SITE_URL } from '@/lib/site'

interface BusinessHours {
  dayOfWeek: string | string[]
  opens: string
  closes: string
}

interface LocalBusinessSchemaProps {
  businessHours?: BusinessHours[]
  serviceArea?: string[]
  hasMap?: boolean
  acceptsReservations?: boolean
  priceRange?: string
}

export default function LocalBusinessSchema({
  businessHours,
  serviceArea = ['Harju maakond', 'Tallinn', 'Eesti'],
  hasMap = true,
  acceptsReservations = true,
  priceRange = '€€',
}: LocalBusinessSchemaProps) {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Leatex OÜ',
    description:
      'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga',
    url: SITE_URL,
    logo: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/logo/1753687994168-File-EU.jpg',
    image:
      'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/logo/1753687994168-File-EU.jpg',
    telephone: '+37259197172',
    email: 'pavel@leatex.ee',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lillemäe tee 1, box 8',
      addressLocality: 'Rannamõisa',
      postalCode: '76906',
      addressRegion: 'Harju maakond',
      addressCountry: 'EE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 59.418978563123666,
      longitude: 24.540755783491555,
    },
    openingHoursSpecification: businessHours?.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.dayOfWeek,
      opens: hours.opens,
      closes: hours.closes,
    })),
    areaServed: serviceArea.map((area) => ({
      '@type': 'Place',
      name: area,
    })),
    hasMap,
    acceptsReservations,
    priceRange,
    paymentAccepted: ['Cash', 'Credit Card', 'Bank Transfer'],
    currenciesAccepted: 'EUR',
    sameAs: [
      'https://facebook.com/leatex',
      'https://linkedin.com/company/leatex',
      'https://instagram.com/leatex',
    ],
    foundingDate: '2020',
    slogan: 'Kvaliteetsed kotid ja pakendid kohandatud trükiga',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessSchema),
      }}
    />
  )
}
