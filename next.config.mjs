/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    formats: ['image/avif', 'image/webp'],
minimumCacheTTL: 60 * 60 * 24,
  },
  allowedDevOrigins: [
    'ais-dev-zyyli5t7wwgw4bwbjmwb6b-199417991940.europe-west2.run.app',
    'ais-pre-zyyli5t7wwgw4bwbjmwb6b-199417991940.europe-west2.run.app',
    '*.europe-west2.run.app',
    '*.run.app',
  ],
}

export default nextConfig
