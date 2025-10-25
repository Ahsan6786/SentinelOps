import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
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
        protocol: 'https'
        ,
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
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
    ]
  },
};

export default nextConfig;
