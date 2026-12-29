import type { NextConfig } from 'next'

const noindex = [{ key: 'X-Robots-Tag', value: 'noindex' }]

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/home', destination: '/', permanent: true }]
  },
  async headers() {
    // Only the published site goes to the search engines.
    if (process.env.VERCEL_ENV !== 'production') return [{ source: '/:path*', headers: noindex }]
    return [
      { source: '/studio/:path*', headers: noindex },
      { source: '/:path*', has: [{ type: 'host', value: '.*\\.vercel\\.app' }], headers: noindex },
    ]
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  turbopack: {
    root: import.meta.dirname,
    // Tailwind CSS v4 with Turbopack (see src/app/globals.css).
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
}

export default nextConfig
