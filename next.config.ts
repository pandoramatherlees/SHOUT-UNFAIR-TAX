import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable image optimization for production
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
