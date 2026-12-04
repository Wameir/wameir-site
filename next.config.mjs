/*
 * Content-Security-Policy. The other security headers (HSTS, X-Frame-Options,
 * Referrer-Policy, ...) are set by a Cloudflare response-header rule; this one
 * lives here so changes to it get reviewed in a PR.
 * - Inline scripts stay allowed: Next streams page data in inline scripts and
 *   the GA4 tag starts with one. Nonces would make every page render on request.
 * - Google Analytics 4 (googletagmanager.com, google-analytics.com) and
 *   Cloudflare Web Analytics, whose beacon Cloudflare injects at the edge.
 * - challenges.cloudflare.com is Turnstile, for the contact form once it's on.
 * Production builds only: `next dev` needs eval and its own websocket.
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://static.cloudflareinsights.com https://challenges.cloudflare.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://cloudflareinsights.com",
  "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Images are served from /public and pre-toned per §4A (no runtime CSS filters),
  // so the built-in optimizer is unnecessary.
  images: {
    unoptimized: true,
  },
  // /selling became /owners (Dec 2026). The #how-it-works anchor survives the
  // redirect because /owners keeps that section id. /letter is the short link
  // printed on outreach letters; the src tag lets GA4 count those visits and
  // carries no personal data.
  async redirects() {
    return [
      { source: "/selling", destination: "/owners", statusCode: 301 },
      { source: "/letter", destination: "/owners?src=letter", statusCode: 302 },
    ];
  },
  async headers() {
    if (process.env.NODE_ENV !== "production") return [];
    return [
      {
        source: "/(.*)",
        headers: [{ key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY }],
      },
    ];
  },
};

export default nextConfig;

// Enable Cloudflare bindings (env vars, KV, etc.) during `next dev` via the
// OpenNext adapter. No-op in production builds. Wrapped so a plain `next build`
// without the adapter installed still works.
try {
  const { initOpenNextCloudflareForDev } = await import("@opennextjs/cloudflare");
  await initOpenNextCloudflareForDev();
} catch {
  // adapter not installed / not in a dev context — ignore
}
