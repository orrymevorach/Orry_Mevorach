/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Build from this project folder. Without this, Turbopack picks the parent
  // folder because it also has a package-lock.json.
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ['image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.ctfassets.net',
        port: '',
      },
    ],
  },
};

module.exports = nextConfig;
