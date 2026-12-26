/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [48, 96, 256, 384],
  },
  async redirects() {
    return [
      { source: '/services/ai-built-applications', destination: '/services/ai-websites', permanent: true },
      { source: '/automations', destination: '/services/backend-systems', permanent: true },
      { source: '/proof', destination: '/testimonials', permanent: true },
      { source: '/results', destination: '/testimonials', permanent: true },
      { source: '/live-proof', destination: '/testimonials', permanent: true },
      { source: '/ai-agents', destination: '/services/ai-agents', permanent: true },
      { source: '/lead-gen', destination: '/services/automated-outreach', permanent: true },
    ];
  },
};

module.exports = nextConfig;
