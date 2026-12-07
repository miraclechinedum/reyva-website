/**
 * Reyva — Next.js configuration
 *
 * The site is deployed to static hosting (Porkbun), so it is built as a
 * fully static export: `npm run build` writes plain HTML/CSS/JS/assets to /out.
 * Do not add features that require a running Node.js server (API routes,
 * route handlers that run per-request, Server Actions, middleware/proxy, ISR).
 */

if (!process.env.NEXT_PUBLIC_SITE_URL && process.env.NODE_ENV === 'production') {
  console.warn(
    '\n⚠  NEXT_PUBLIC_SITE_URL is not set. Canonical URLs, Open Graph URLs and sitemap.xml ' +
      'will use the placeholder domain. Set it in .env.production before deploying.\n'
  );
}

/**
 * DEVELOPMENT ONLY — origins allowed to load the dev server's client assets.
 *
 * Next.js 16 blocks cross-origin requests to dev resources (/_next/*, HMR)
 * unless the page was opened via `localhost`. Opening the dev server through
 * 127.0.0.1 or the "Network" URL (e.g. http://192.168.x.x:3000 on a phone)
 * otherwise serves styled HTML whose JavaScript never hydrates — so the menu,
 * portfolio filters and accordions silently do nothing.
 *
 * Allowed here: loopback, private LAN ranges (RFC 1918) and *.local hostnames.
 * `*` matches exactly one hostname label. Add extra hosts (e.g. a tunnel) with
 * NEXT_DEV_ALLOWED_ORIGINS="host1,*.host2". Ignored by `next build`.
 */
const privateLanOrigins = [
  '127.0.0.1',
  '10.*.*.*',
  '192.168.*.*',
  ...Array.from({ length: 16 }, (_, i) => `172.${16 + i}.*.*`),
  '*.local'
];

const extraDevOrigins = (process.env.NEXT_DEV_ALLOWED_ORIGINS || '')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  allowedDevOrigins: [...privateLanOrigins, ...extraDevOrigins]
};

export default nextConfig;
