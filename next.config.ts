import type { NextConfig } from "next";

// Bundle analyzer configuration
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  // Exclude reference project from TypeScript checking
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Production optimizations
  compress: process.env.NODE_ENV === 'production',
  
  // Experimental features for better performance
  experimental: {
    optimizePackageImports: [
      '@next/font',
      'react',
      'react-dom'
    ],
    // Enable modern bundling
    esmExternals: true,
  },
  
  // Transpile packages for better compatibility
  transpilePackages: ['@supabase/supabase-js'],
  
  // Output configuration
  output: 'standalone',
  poweredByHeader: false,
  
  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    qualities: [55, 60, 65, 70, 75],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ixotpxliaerkzjznyipi.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'ixotpxliaerkzjznyipi.supabase.co',
        pathname: '/storage/v1/render/image/public/**',
      },
    ],
  },
  
  // Webpack optimizations
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: [
          '**/node_modules/**',
          '**/.git/**',
          '**/i18n/source/**',
          '**/i18n/for-translators/**',
          '**/docs/**',
          '**/1600x900 images/**',
          '**/knowledge-base/**',
          '**/leatex-seo-articles-et/**',
          '**/leatex-editorial-covers/**',
        ],
      }
    }

    // Client-only splitChunks — applying browser chunking to the server bundle
    // introduces `self is not defined` during "Collecting page data".
    if (!dev && !isServer) {
      config.optimization.usedExports = true;
      config.optimization.sideEffects = false;

      config.optimization.splitChunks = {
        chunks: 'all',
        minSize: 20000,
        maxSize: 244000,
        cacheGroups: {
          supabase: {
            test: /[\\/]node_modules[\\/]@supabase[\\/]/,
            name: 'supabase',
            chunks: 'all',
            priority: 20,
          },
          react: {
            test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
            name: 'react',
            chunks: 'all',
            priority: 15,
          },
          nextjs: {
            test: /[\\/]node_modules[\\/]next[\\/]/,
            name: 'nextjs',
            chunks: 'all',
            priority: 10,
          },
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 5,
          },
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            enforce: true,
            priority: 1,
          },
        },
      };

      config.resolve.alias = {
        ...config.resolve.alias,
        '@': require('path').resolve(__dirname, 'src'),
      };
    }

    if (dev && isServer) {
      config.optimization.minimize = false;
      config.optimization.minimizer = [];
    }

    return config;
  },
  
  async redirects() {
    const market = (process.env.NEXT_PUBLIC_MARKET || 'et').toLowerCase()

    // FI project: Estonian hub paths → Finnish (exact only).
    // Nested product/KB/blog slug maps live in middleware — do not :path* here
    // or ET slugs would stick under FI hubs.
    const fiPageRedirects =
      market === 'fi'
        ? (
            [
              ['/tooted', '/tuotteet'],
              ['/riidest-kotid', '/kangaskassit'],
              ['/paberkotid', '/paperikassit'],
              ['/nooriga-kotid', '/nyoripussit'],
              ['/sussikotid', '/jumppapussit'],
              ['/teadmistebaas', '/tietopankki'],
              ['/portfoolio', '/referenssit'],
              ['/meist', '/meista'],
              ['/kontakt', '/yhteystiedot'],
              ['/privaatsus', '/tietosuoja'],
              ['/ostutingimused', '/myyntiehdot'],
              ['/shoe-bags', '/jumppapussit'],
            ] as [string, string][]
          ).flatMap(([from, to]) => [
            { source: from, destination: to, permanent: true },
            { source: `${from}/`, destination: to, permanent: true },
          ])
        : [
            {
              source: '/shoe-bags',
              destination: '/sussikotid',
              permanent: true,
            },
            {
              source: '/shoe-bags/',
              destination: '/sussikotid',
              permanent: true,
            },
          ]

    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'leatex.ee' }],
        destination: 'https://www.leatex.ee/:path*',
        permanent: true,
      },
      ...fiPageRedirects,
      // Knowledge Base slug canonicalization (package SEO_STRATEGY) — EE paths;
      // on FI, middleware then 301s the ET hub/slug to Finnish.
      { source: '/teadmistebaas/puuvillakotid-logoga', destination: '/teadmistebaas/puuvillakoti-valimine', permanent: true },
      { source: '/teadmistebaas/paberkotid-logoga', destination: '/teadmistebaas/paberkoti-valimine', permanent: true },
      { source: '/teadmistebaas/paberkottide-moodud', destination: '/teadmistebaas/paberkoti-moodud', permanent: true },
      { source: '/teadmistebaas/paberkottide-sangad', destination: '/teadmistebaas/paberkoti-sangad', permanent: true },
      { source: '/teadmistebaas/pruunid-voi-valged-paberkotid', destination: '/teadmistebaas/pruun-voi-valge-paberkott', permanent: true },
      { source: '/teadmistebaas/nooriga-kotid-kasutus', destination: '/teadmistebaas/nooriga-kottide-juhend', permanent: true },
      { source: '/teadmistebaas/logo-trykiks-ettevalmistamine', destination: '/teadmistebaas/logo-trykiks', permanent: true },
      { source: '/teadmistebaas/logoga-kottide-hinnad', destination: '/teadmistebaas/logoga-kottide-hind', permanent: true },
      { source: '/teadmistebaas/paber-vs-puuvill', destination: '/teadmistebaas/kottide-keskkonnamoju', permanent: true },
      { source: '/teadmistebaas/promokotid-uritustele', destination: '/teadmistebaas/messikotid', permanent: true },
      { source: '/teadmistebaas/sussikotid-koolidele', destination: '/teadmistebaas/logoga-sussikotid', permanent: true },
      { source: '/teadmistebaas/sussikotid-voi-puuvillakotid', destination: '/teadmistebaas/sussikott-voi-puuvillakott', permanent: true },
      { source: '/teadmistebaas/kuidas-tellida-logoga-kotte', destination: '/teadmistebaas/logoga-kottide-tellimine', permanent: true },
      { source: '/teadmistebaas/puuvill-vs-canvas', destination: '/teadmistebaas/puuvill-ja-canvas', permanent: true },
      { source: '/teadmistebaas/puuvillakottide-hooldus', destination: '/teadmistebaas/puuvillakoti-hooldus', permanent: true },
      { source: '/teadmistebaas/keskkonnamoju-vordlus', destination: '/teadmistebaas/kottide-keskkonnamoju', permanent: true },
      { source: '/teadmistebaas/puuvillakottide-keskkonnasobralikkus', destination: '/teadmistebaas/puuvillakoti-keskkonnamoju', permanent: true },
      { source: '/teadmistebaas/10-turundusvotti', destination: '/teadmistebaas/logoga-kotid-turunduses', permanent: true },
      { source: '/teadmistebaas/kaupluse-pakend', destination: '/teadmistebaas/kaupluse-pakendi-valimine', permanent: true },
      { source: '/teadmistebaas/arikingitused-ja-onboarding', destination: '/teadmistebaas/arikingituste-kotid', permanent: true },
      { source: '/teadmistebaas/paberkotid-kliendikogemus', destination: '/teadmistebaas/paberkotid-kaupluses', permanent: true },
      { source: '/teadmistebaas/nooriga-kotid-pakendamiseks', destination: '/teadmistebaas/riidest-kingikotid', permanent: true },
    ];
  },

  // Headers for better caching and security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
      {
        source: '/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
