import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import CriticalCSS from '@/components/CriticalCSS'
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'
import { SITE_URL } from '@/lib/site'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-jakarta',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Leatex - Kvaliteetsed kotid ja pakendid',
    template: '%s | Leatex',
  },
  description:
    'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
  keywords:
    'kotid, pakendid, puuvillakotid, paberkotid, nööriga kotid, sussikotid, trükk, personaliseerimine, Estonia',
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
    title: 'Leatex - Kvaliteetsed kotid ja pakendid',
    description:
      'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga.',
    url: SITE_URL,
    siteName: 'Leatex',
    locale: 'et_EE',
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Leatex' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leatex - Kvaliteetsed kotid ja pakendid',
    description:
      'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga.',
    images: ['/twitter-image'],
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      et: SITE_URL,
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
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Leatex OÜ',
    url: SITE_URL,
    logo: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/logo/1753687994168-File-EU.jpg',
    description:
      'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga',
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
      availableLanguage: ['Estonian', 'English'],
    },
    sameAs: [
      'https://facebook.com/leatex',
      'https://linkedin.com/company/leatex',
      'https://instagram.com/leatex',
    ],
  }

  return (
    <html lang="et" className={jakarta.variable}>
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
