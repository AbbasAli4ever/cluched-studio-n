/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Reduce memory usage and improve compilation speed
  experimental: {
    optimizePackageImports: ['@/screens', '@/components'],
  },
}

module.exports = nextConfig
