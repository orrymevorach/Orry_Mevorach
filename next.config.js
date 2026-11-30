/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Build from this project folder. Without this, Turbopack picks the parent
  // folder because it also has a package-lock.json.
  turbopack: {
    root: __dirname,
  },
  // Security headers sent with every page and API response.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Stop other sites from showing this site inside a frame, which
          // blocks clickjacking tricks on the contact form.
          { key: 'X-Frame-Options', value: 'DENY' },
          // Make browsers use the declared file type instead of guessing it.
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Send only the site's origin, not full page URLs, to other sites.
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Tell browsers to use HTTPS for this domain for the next two years.
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000',
          },
          // Turn off browser features the site never uses.
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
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
