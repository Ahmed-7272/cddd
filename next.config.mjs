/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Optimize for mobile routing
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  // Ensure proper client-side routing
  trailingSlash: false,
  // Optimize for mobile performance
  compress: true,
  poweredByHeader: false,
}

export default nextConfig
