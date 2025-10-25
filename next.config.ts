/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    allowedDevOrigins: [
      'https://3000-firebase-studio-1749880724342.cluster-c23mj7ubf5fxwq6nrbev4ugaxa.cloudworkstations.dev',
      'https://baseten.africa',
    ],
  },
};

export default nextConfig;
