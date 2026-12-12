import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import CriticalCSS from '@/components/CriticalCSS'
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'
import { SITE_URL } from '@/lib/site'
import { getContentLocale, getHreflangLang, getHtmlLang, getMarket, getOgLocale } from '@/lib/market'
import { merchantReturnPolicy } from '@/lib/seo/merchantOffer'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-jakarta',
})

const market = getMarket()
const htmlLang = getHtmlLang()
const hreflangLang = getHreflangLang()

const defaultTitle =
  market === 'fi'
    ? 'Leatex – Laadukkaat kassit ja pakkaukset'
    : market === 'se'
      ? 'Leatex – Kvalitetspåsar och förpackningar'
      : market === 'dk'
        ? 'Leatex – Kvalitetsposer og emballage'
        : market === 'de'
          ? 'Leatex – Qualitätstaschen und Verpackungen'
          : market === 'fr'
            ? 'Leatex – Sacs et emballages de qualité'
            : market === 'at'
              ? 'Leatex – Qualitätstaschen und Verpackungen'
              : market === 'nl'
                ? 'Leatex – Kwaliteitstassen en verpakkingen'
                : 'Leatex - Kvaliteetsed kotid ja pakendid'
const defaultDescription =
  market === 'fi'
    ? 'Laadukkaat puuvillakassit, paperikassit, nyöripussit ja pakkaukset räätälöidyllä painatuksella. Pyydä tarjous jo tänään!'
    : market === 'se'
      ? 'Kvalitetspåsar i bomull och papper med tryck. Begär offert idag!'
      : market === 'dk'
        ? 'Kvalitetsposer i bomuld og papir med tryk. Bed om tilbud i dag!'
        : market === 'de'
          ? 'Qualitätstaschen aus Baumwolle und Papier mit Druck. Angebot jetzt anfordern!'
          : market === 'fr'
            ? 'Sacs en coton et en papier de qualité avec impression. Demandez un devis dès aujourd’hui !'
            : market === 'at'
              ? 'Qualitätstaschen aus Baumwolle und Papier mit Druck für Österreich. Angebot jetzt anfordern!'
              : market === 'nl'
                ? 'Kwaliteitsvolle katoenen tassen, papieren tassen, trekkoordtassen en verpakkingen met bedrukking op maat. Vraag vandaag nog een offerte aan!'
                : 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!'
const defaultKeywords =
  market === 'fi'
    ? 'kassit, pakkaukset, puuvillakassit, paperikassit, nyöripussit, jumppapussit, painatus, Suomi'
    : market === 'se'
      ? 'påsar, förpackningar, bomullspåsar, papperspåsar, gympapåsar, tryck, Sverige'
      : market === 'dk'
        ? 'papirsposer, stofposer, bomuldsposer, poser med logo, trykte poser, Danmark, Leatex'
        : market === 'de'
          ? 'papiertaschen, stofftaschen, baumwolltaschen, taschen mit logo, bedruckte taschen, Deutschland, Leatex'
          : market === 'fr'
            ? 'sacs en papier, sacs en tissu, sacs en coton, sacs avec logo, sacs imprimés, France, Leatex'
            : market === 'at'
              ? 'papiertaschen, stofftaschen, baumwolltaschen, taschen mit logo, bedruckte taschen, Österreich, Leatex'
              : market === 'nl'
                ? 'papieren tassen, stoffen tassen, katoenen tassen, tassen met logo, bedrukte tassen, Nederland, Leatex'
                : 'kotid, pakendid, puuvillakotid, paberkotid, nööriga kotid, sussikotid, trükk, personaliseerimine, Estonia'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: '%s | Leatex',
  },
  description: defaultDescription,
  keywords: defaultKeywords,
  authors: [{ name: 'Leatex OÜ' }],
  creator: 'Leatex OÜ',
  publisher: 'Leatex OÜ',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        url: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/favicon.ico',
      },
    ],
    apple:
      'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/apple-touch-icon.png',
    shortcut:
      'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/favicon.ico',
  },
  manifest:
    'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/site.webmanifest',
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: SITE_URL,
    siteName: 'Leatex',
    locale: getOgLocale(),
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Leatex' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: ['/twitter-image'],
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      [hreflangLang]: SITE_URL,
      'x-default': SITE_URL,
    },
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ea384c',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = getContentLocale()
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Leatex OÜ',
    url: SITE_URL,
    logo: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/logo/1753687994168-File-EU.jpg',
    description:
      locale === 'fi'
        ? 'Laadukkaat puuvillakassit, paperikassit, nyöripussit ja pakkaukset logopainatuksella'
        : locale === 'sv'
          ? 'Kvalitetspåsar i bomull och papper med logotyptryck'
          : locale === 'da'
            ? 'Kvalitetsposer i bomuld og papir med logotytryk'
            : locale === 'de' || locale === 'at'
              ? 'Qualitätstaschen aus Baumwolle und Papier mit Logodruck'
              : locale === 'fr'
                ? 'Sacs en coton et en papier de qualité avec impression de logo'
                : locale === 'nl'
                  ? 'Kwaliteitsvolle katoenen en papieren tassen met logodruk'
                  : 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lillemäe tee 1, box 8',
      addressLocality: 'Rannamõisa',
      postalCode: '76906',
      addressRegion: 'Harju maakond',
      addressCountry: 'EE',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+37259197172',
      email: 'pavel@leatex.ee',
      contactType: 'customer service',
      availableLanguage:
        locale === 'fi'
          ? ['Finnish', 'English', 'Estonian']
          : locale === 'sv'
            ? ['Swedish', 'English', 'Estonian']
            : locale === 'da'
              ? ['Danish', 'English', 'Estonian']
              : locale === 'de' || locale === 'at'
                ? ['German', 'English', 'Estonian']
                : locale === 'fr'
                  ? ['French', 'English', 'Estonian']
                  : locale === 'nl'
                    ? ['Dutch', 'English', 'Estonian']
                    : ['Estonian', 'English'],
    },
    sameAs: [
      'https://facebook.com/leatex',
      'https://linkedin.com/company/leatex',
      'https://instagram.com/leatex',
    ],
    hasMerchantReturnPolicy: merchantReturnPolicy(),
  }

  return (
    <html lang={htmlLang} className={jakarta.variable}>
      <head>
        <CriticalCSS />
        <link rel="dns-prefetch" href="//ixotpxliaerkzjznyipi.supabase.co" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link rel="preconnect" href="https://ixotpxliaerkzjznyipi.supabase.co" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <meta name="geo.region" content="EE" />
        <meta name="geo.country" content="Estonia" />
        <meta name="geo.placename" content="Rannamõisa, Harju maakond" />
        <meta name="ICBM" content="59.418978563123666, 24.540755783491555" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <GoogleAnalytics trackingId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID || ''} />
      </head>
      <body className={`${jakarta.className} font-sans`}>
        <div className="min-h-screen bg-surface">
          <Navigation />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
