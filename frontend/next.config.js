/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  
  // Configure page generation
  experimental: {
    optimizePackageImports: ['@/components'],
  },
  
  // Add headers to prevent caching issues
  async headers() {
    return [
      {
        source: '/dashboard/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'private, no-cache, no-store, must-revalidate',
          },
        ],
      },
    ];
  },

  // Configure redirects
  async redirects() {
    return [];
  },
};

module.exports = nextConfig;
