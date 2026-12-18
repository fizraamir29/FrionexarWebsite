// Security headers + a Content-Security-Policy that allows ONLY the tracking tools we use
// (Google Tag Manager/Analytics, Meta Pixel, Microsoft Clarity). Everything else is blocked.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://*.clarity.ms",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.facebook.com https://connect.facebook.net https://*.clarity.ms",
  "frame-src https://www.googletagmanager.com https://www.facebook.com",
  "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", 'upgrade-insecure-requests',
].join('; ');

const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

export default {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  images: { formats: ['image/avif', 'image/webp'], minimumCacheTTL: 2592000 },
  async headers() {
    const h = process.env.NODE_ENV === 'production' ? [...security, { key: 'Content-Security-Policy', value: csp }] : security;
    return [
      { source: '/(.*)', headers: h },
      { source: '/work/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
  // Old / alternate URLs → current pages (fixes 404s Google still has indexed).
  async redirects() {
    return [
      { source: '/plans', destination: '/packages', permanent: true },
      { source: '/pricing', destination: '/packages', permanent: true },
      { source: '/portfolio-case-studies', destination: '/portfolio', permanent: true },
      { source: '/case-study', destination: '/case-studies', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/services/web-development', destination: '/services/website-development', permanent: true },
      { source: '/services/web-seo', destination: '/services/seo-services', permanent: true },
      { source: '/services/reels-video-shoot', destination: '/services/video-production', permanent: true },
      { source: '/services/video-editing', destination: '/services/video-production', permanent: true },
      { source: '/services/post-design', destination: '/services/graphic-design', permanent: true },
      { source: '/services/social-media-management', destination: '/services/social-media-marketing', permanent: true },
      { source: '/services/social-media-optimization', destination: '/services/social-media-marketing', permanent: true },
      { source: '/services/ai-automation-chatbots', destination: '/services/ai-chatbot-development', permanent: true },
    ];
  },
};
