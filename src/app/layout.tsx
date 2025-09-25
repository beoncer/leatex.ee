import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import TopBar from '@/components/TopBar'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import PerformanceMonitor from '@/components/PerformanceMonitor'
import CriticalCSS from '@/components/CriticalCSS'
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'

// Optimized font loading with preload
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap', // Better performance
  preload: true,
  fallback: ['system-ui', 'arial'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Leatex - Kvaliteetsed kotid ja pakendid',
  description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga. Küsi pakkumist juba täna!',
  keywords: 'kotid, pakendid, puuvillakotid, paberkotid, nööriga kotid, sussikotid, trükk, personaliseerimine, Estonia',
  authors: [{ name: 'Leatex OÜ' }],
  creator: 'Leatex OÜ',
  publisher: 'Leatex OÜ',
  robots: 'index, follow',
  icons: {
    icon: [
      { url: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/favicon.ico' }
    ],
    apple: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/apple-touch-icon.png',
    shortcut: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/favicon.ico'
  },
  manifest: 'https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/site.webmanifest',
  openGraph: {
    title: 'Leatex - Kvaliteetsed kotid ja pakendid',
    description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga.',
    url: 'https://www.leatex.ee',
    siteName: 'Leatex',
    locale: 'et_EE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leatex - Kvaliteetsed kotid ja pakendid',
    description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga.',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#DC2626',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Leatex OÜ",
    "url": "https://leatex.ee",
    "logo": "https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/logo/1753687994168-File-EU.jpg",
    "description": "Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Lillemäe tee 1, box 8",
      "addressLocality": "Rannamõisa",
      "postalCode": "76906",
      "addressRegion": "Harju maakond",
      "addressCountry": "EE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 59.418978563123666,
      "longitude": 24.540755783491555
    },
    "openingHours": "Mo-Fr 09:00-17:00",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+37259197172",
      "email": "pavel@leatex.ee",
      "contactType": "customer service",
      "availableLanguage": ["Estonian", "English"]
    },
    "paymentAccepted": ["Cash", "Credit Card", "Bank Transfer"],
    "currenciesAccepted": "EUR",
    "priceRange": "€€",
    "sameAs": [
      "https://facebook.com/leatex",
      "https://linkedin.com/company/leatex",
      "https://instagram.com/leatex"
    ]
  }

  return (
    <html lang="et" className={inter.variable}>
      <head>
        {/* Critical CSS for LCP optimization */}
        <CriticalCSS />
        
        {/* Font preloading for better performance */}
        <link
          rel="preload"
          href="/fonts/inter-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        
        {/* Preload critical resources */}
        <link rel="preload" href="https://ixotpxliaerkzjznyipi.supabase.co/storage/v1/object/public/site-assets/favicon/favicon-32x32.png" as="image" type="image/png" />
        
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="//ixotpxliaerkzjznyipi.supabase.co" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        
        {/* Preconnect to critical origins for faster loading */}
        <link rel="preconnect" href="https://ixotpxliaerkzjznyipi.supabase.co" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        
        {/* Estonian market specific meta tags */}
        <meta name="geo.region" content="EE" />
        <meta name="geo.country" content="Estonia" />
        <meta name="geo.placename" content="Rannamõisa, Harju maakond" />
        <meta name="ICBM" content="59.418978563123666, 24.540755783491555" />
        
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        
        {/* Google Analytics */}
        <GoogleAnalytics trackingId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID || ''} />
      </head>
      <body className={`${inter.className} font-sans`}>
        <div className="min-h-screen bg-white">
          <TopBar />
          <Navigation />
          {children}
          <Footer />
          <PerformanceMonitor />
        </div>
      </body>
    </html>
  )
}
