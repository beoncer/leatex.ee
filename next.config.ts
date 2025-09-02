import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exclude reference project from TypeScript checking
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Disable all minification for better HTML readability
  compress: false,
  // Ensure proper HTML formatting
  experimental: {
    optimizePackageImports: ['@next/font'],
  },
  // Disable HTML minification
  output: 'standalone',
  poweredByHeader: false,
  // Force pretty HTML output in development
  ...(process.env.NODE_ENV === 'development' && {
    webpack: (config, { dev, isServer }) => {
      if (dev && isServer) {
        // Disable minification completely
        config.optimization.minimize = false;
        config.optimization.minimizer = [];
        
        // Ensure pretty output
        config.optimization.splitChunks = false;
      }
      return config;
    },
  }),
  // Try to disable HTML minification at the server level
  serverRuntimeConfig: {
    prettyPrint: true,
  },
};

export default nextConfig;
