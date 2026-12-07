/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/Nataliya1110/FOTO/**',
      },
    ],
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
