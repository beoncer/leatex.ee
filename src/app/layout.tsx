import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import TopBar from '@/components/TopBar'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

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
      { url: '/favicon.ico' },
      { url: '/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon.ico'
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'Leatex - Kvaliteetsed kotid ja pakendid',
    description: 'Kvaliteetsed puuvillakotid, paberkotid, paelaga kotid ja pakendid kohandatud trükiga.',
    url: 'https://leatex.ee',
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
      "addressCountry": "EE",
      "addressLocality": "Tallinn"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+37259197172",
      "email": "pavel@leatex.ee",
      "contactType": "customer service"
    },
    "sameAs": [
      "https://facebook.com/leatex",
      "https://linkedin.com/company/leatex",
      "https://instagram.com/leatex"
    ]
  }

  return (
    <html lang="et">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-white">
          <TopBar />
          <Navigation />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
