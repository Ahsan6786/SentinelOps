/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    return [
      {
        // This applies to all routes handled by the Next.js server.
        source: '/:path*',
        headers: [
          {
            key: 'ngrok-skip-browser-warning',
            value: 'true',
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/api/metrics',
        destination: 'https://rocio-preliterate-harlan.ngrok-free.dev/metrics',
      },
      {
        source: '/api/threat',
        destination: 'https://rocio-preliterate-harlan.ngrok-free.dev/threat',
      },
      {
        source: '/api/reports',
        destination: 'https://rocio-preliterate-harlan.ngrok-free.dev/reports',
      },
    ];
  },
};

module.exports = nextConfig;
