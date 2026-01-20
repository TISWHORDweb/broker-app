/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: '/admin',
        destination: '/dashboard/admin-dashboard',
        permanent: false,
      },
    ]
  },
}

module.exports = nextConfig

