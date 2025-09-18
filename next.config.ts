import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    'http://192.168.31.76:3000',
    'http://localhost:3000',
  ],
}

export default nextConfig
