import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // These two keep Next from writing its own AGENTS.md here.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Sanity Studio needs these left out of the server bundle.
  serverExternalPackages: ["isomorphic-dompurify"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: `/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/**` }],
  },
  // The share pictures read these from disk while the site is running.
  outputFileTracingIncludes: { "/**/opengraph-image": ["./public/works/*.jpg", "./public/faces/*.jpg"] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Nobody else's page may wrap this site in a frame. The studio is left out because Sanity's dashboard frames it.
      { source: "/((?!studio).*)", headers: [{ key: "Content-Security-Policy", value: "frame-ancestors 'self'" }] },
    ];
  },
  async redirects() {
    // Old addresses, kept alive. Sent as temporary so they can still change.
    return [
      { source: "/archive", destination: "/work", permanent: false },
      { source: "/about", destination: "/ace", permanent: false },
      { source: "/curated/:slug", destination: "/shows", permanent: false },
    ];
  },
};

export default nextConfig;
