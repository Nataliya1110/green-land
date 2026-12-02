/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  allowedDevOrigins: [
    'ais-dev-zyyli5t7wwgw4bwbjmwb6b-199417991940.europe-west2.run.app',
    'ais-pre-zyyli5t7wwgw4bwbjmwb6b-199417991940.europe-west2.run.app',
    '*.europe-west2.run.app',
    '*.run.app',
  ],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
