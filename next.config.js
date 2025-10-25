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
        destination: 'https://sentinelops-backend-2.onrender.com/metrics',
      },
      {
        source: '/api/threat',
        destination: 'https://sentinelops-backend-2.onrender.com/threat',
      },
      {
        source: '/api/reports',
        destination: 'https://sentinelops-backend-2.onrender.com/reports',
      },
    ];
  },
};

module.exports = nextConfig;
