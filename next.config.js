/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    requestInsights: true,
  },
}

module.exports = nextConfig
