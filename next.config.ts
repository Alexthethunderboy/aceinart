import type { NextConfig } from "next";
import { widths } from "./lib/picture-sizes.json";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // These two keep Next from writing its own AGENTS.md here.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Sanity Studio needs these left out of the server bundle.
  serverExternalPackages: ["isomorphic-dompurify"],
  images: {
    loader: "custom",
    loaderFile: "./lib/picture-loader.ts",
    imageSizes: widths.slice(0, 1),
    deviceSizes: widths.slice(1),
    qualities: [75, 90],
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
      { source: "/sized/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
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
