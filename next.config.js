/** Content-Security-Policy. Every outside host the site loads from:
 *  - YouTube (privacy-enhanced embeds on /freebies, loaded on click) and
 *    its thumbnails
 *  - Google Sheets (library embed)
 *  - simpleicons CDN (fallback brand icons)
 *  - Vercel Blob storage (old hosted images)
 *  - Vercel Analytics and Speed Insights (same origin in production,
 *    va.vercel-scripts.com in previews)
 *  Add a host here before using it, or the browser will block it. */
const CSP = [
  "default-src 'self'",
  // next dev needs eval for fast refresh; production builds never do.
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"} https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.simpleicons.org https://i.ytimg.com https://hebbkx1anhila5yf.public.blob.vercel-storage.com",
  "font-src 'self' data:",
  `connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com${process.env.NODE_ENV === "production" ? "" : " ws: wss:"}`,
  "frame-src https://www.youtube-nocookie.com https://docs.google.com",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ")

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  
  // Performance optimizations
  compress: true,
  poweredByHeader: false,
  
  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    // Next 16 only honours quality values listed here; anything else is
    // silently clamped. The hero (85) and project-stack covers (92) were
    // being served at the default 75.
    qualities: [75, 85, 92],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hebbkx1anhila5yf.public.blob.vercel-storage.com",
      },
      // YouTube thumbnails for the click-to-load video previews.
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
  },
  
  // Redirects
  async redirects() {
    return [
      { source: "/favicon.ico", destination: "/favicon-32.png", permanent: true },
      // /about was folded into Home, then brought back in Oct 2026 as the
      // dedicated "who is Mohamed Dhia Arfa" page (name SEO / GEO), so the
      // old /about -> / redirect is gone.
      // Sep 30 SEO fix: /case-study/meetup-pro was a legacy standalone route
      // duplicating /work/meetup-pro (same project, different title/body,
      // both indexable -- a real duplicate-content problem an earlier audit
      // had already flagged and that was never actually fixed). The page
      // and its dedicated body component are deleted; this redirect covers
      // any bookmark, backlink, or search-indexed URL still pointing at it.
      { source: "/case-study/meetup-pro", destination: "/work/meetup-pro", permanent: true },
      // Dec 2026 audit: English has no prefix, so /en returned the 404 page.
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      // Oct 2026: the client's name is ONE SPACE (was misspelled "Lone Space").
      { source: "/work/lone-space", destination: "/work/one-space", permanent: true },
      { source: "/:locale(fr|ar)/work/lone-space", destination: "/:locale/work/one-space", permanent: true },
      // Sep 30 CRITICAL fix/revert: this host-based redirect (added earlier
      // the same day to force www -> apex) turned out to directly conflict
      // with Vercel's actual project domain configuration, which redirects
      // the OPPOSITE direction (apex -> www is the real primary domain,
      // confirmed live via curl). Together the two rules bounced every
      // single URL back and forth forever (apex -> www via Vercel -> apex
      // via this rule -> www via Vercel -> ...), a full site outage caught
      // right after deploying. Removed entirely; canonical URLs across the
      // codebase (lib/profile.ts SITE_URL, metadataBase, sitemap, robots)
      // were switched to www to match what Vercel actually serves instead.
    ]
  },
  
  // Headers for security and performance
  async headers() {
    return [
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/freebies/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-XSS-Protection",
            value: "0",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            // Dec 2026 audit: the policy had no script-src or default-src, so
            // it could not stop an injected script from loading code from, or
            // sending data to, another site. It now allowlists every outside
            // host the site really uses. 'unsafe-inline' stays for scripts
            // because Next.js streams page data in inline scripts; removing
            // it needs per-request nonces, which would make every page
            // dynamic (slower, and paid server time on every view).
            key: "Content-Security-Policy",
            value: CSP,
          },
          {
            // Vercel serves pages with "Access-Control-Allow-Origin: *". Pages
            // are public anyway, but there is no reason to invite other sites
            // to read them from a visitor's browser.
            key: "Access-Control-Allow-Origin",
            value: "https://www.dhia-portfolio.com",
          },
        ],
      },
    ]
  },
  
  // Build optimizations
  // Next 16 removed the `eslint` next.config.js key entirely — next build
  // (Turbopack) no longer runs ESLint at all, lint is a fully separate
  // `next lint` step (already wired into .github/workflows/ci.yml).
  typescript: {
    ignoreBuildErrors: false,
  },
  
  // Experimental features for better performance
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "@radix-ui/react-accordion", "@radix-ui/react-dialog", "@radix-ui/react-dropdown-menu"],
  },

  // app/api/og/route.tsx reads project photos straight off disk (avoids a
  // self-fetch that Vercel's deployment protection was intercepting) using
  // a runtime query-param path Next's tracer can't statically discover, so
  // the whole images folder is force-included in that function's bundle.
  outputFileTracingIncludes: {
    "/api/og": ["./public/images/**/*.{png,jpg,jpeg,webp,gif}"],
  },

  // Oct 2026: Vercel warned the free plan was at 75% of its 10 GB Function
  // Storage. Each deployment was storing about 100 MB of functions. Almost
  // half of that was sharp's native binaries (glibc, musl and wasm builds),
  // which no function uses: Vercel optimizes images outside our functions,
  // and next/og renders with resvg. The OG route also pulled in all of
  // public/ (PDFs, fonts, other folders) because of process.cwd(); it only
  // reads /images, which the include above keeps.
  outputFileTracingExcludes: {
    "*": ["node_modules/@img/**", "node_modules/sharp/**"],
    "/api/og": [
      "public/{img,projects,freebies,fonts,og,resumes,email}/**",
      "public/*.{png,ico,json}",
      "videos/**",
    ],
  },
}

module.exports = nextConfig
