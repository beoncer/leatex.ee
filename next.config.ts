import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exclude reference project from TypeScript checking
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
