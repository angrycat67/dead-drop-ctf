import type { NextConfig } from "next";

// Security headers applied to every route. Notably X-Content-Type-Options,
// which is the direct mitigation for "a spoofed image file gets sniffed
// as something else by the browser" — it tells the browser to trust the
// Content-Type header exactly as sent (which lib/blob.ts now sets
// explicitly from the *detected* file type) instead of guessing from the
// content itself.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Admin panel and dashboard shouldn't be embeddable in a frame anywhere
  // — closes a clickjacking angle on the two pages that actually matter.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Content-Security-Policy",
    // Next.js (App Router + Turbopack) injects inline scripts for hydration
    // and its module loader on every page — 'unsafe-inline' is unavoidable
    // here without a custom nonce middleware (which would require a real
    // server, not just next dev). The other directives still meaningfully
    // reduce attack surface: frame-ancestors blocks clickjacking, form-action
    // prevents form hijacking, base-uri stops base-tag injection, and
    // X-Content-Type-Options (above) stops MIME sniffing.
    value: [
      "default-src 'self'",
      "frame-src 'self' https://www.google.com https://maps.google.com",
      "img-src 'self' data: https://*.public.blob.vercel-storage.com",
      "style-src 'self' 'unsafe-inline'",
      // 'unsafe-inline' required: Next.js hydration + Turbopack module loader
      // both inject inline <script> tags that cannot be hashed statically.
      // 'unsafe-eval' required: React dev mode uses eval() for call stack
      // reconstruction and debugging overlays. React explicitly states it
      // will never use eval() in production builds.
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      // Allow Next.js HMR WebSocket in dev and same-origin fetch (Server Actions).
      "connect-src 'self'",
      // Next.js may register a service worker for prefetching.
      "worker-src 'self' blob:",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
