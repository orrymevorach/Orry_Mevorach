const isDevelopment = process.env.NODE_ENV === 'development';

// Google Analytics 4 sends page views to several Google domains, and to
// doubleclick.net and a country-specific google domain when Google Signals is
// on. Hits to a blocked domain are lost, so keep this list complete.
const googleAnalyticsOrigins = [
  'https://www.googletagmanager.com',
  'https://*.googletagmanager.com',
  'https://www.google-analytics.com',
  'https://*.google-analytics.com',
  'https://analytics.google.com',
  'https://*.analytics.google.com',
  'https://*.g.doubleclick.net',
  'https://www.google.com',
  'https://www.google.ca',
];
const imageOrigins = [
  'https://images.ctfassets.net',
  'https://orry-mevorach.s3.ca-central-1.amazonaws.com',
];

// Content Security Policy: the browser refuses to load scripts, styles, images,
// fonts and network requests from any origin not listed here, which limits what
// injected code could do. When adding a new third-party service (analytics,
// embeds, image hosts), add its origin here or the browser will block it.
// - 'unsafe-inline' scripts are needed for Next.js page data and the inline
//   Google Analytics setup in pages/_app.js.
// - 'unsafe-eval' is only allowed in `next dev`, which uses eval for hot reloading.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${
    isDevelopment ? "'unsafe-eval' " : ''
  }https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  `img-src 'self' data: blob: ${[...imageOrigins, ...googleAnalyticsOrigins].join(' ')}`,
  "font-src 'self' data: https://cdn.jsdelivr.net",
  `connect-src 'self' ${googleAnalyticsOrigins.join(' ')}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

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
          { key: 'Content-Security-Policy', value: contentSecurityPolicy },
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
      {
        protocol: 'https',
        hostname: 'orry-mevorach.s3.ca-central-1.amazonaws.com',
        port: '',
      },
    ],
  },
};

module.exports = nextConfig;
