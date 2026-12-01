import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // /about used to be its own route and is already indexed; the about section
  // now lives on the home page, so send that URL to it rather than 404.
  async redirects() {
    return [{ source: "/about", destination: "/#about", permanent: true }];
  },
  // Baseline security headers (Vercel sends only HSTS by default) and a week
  // of caching for the unhashed images in /public, which otherwise go out
  // with max-age=0. Not `immutable`: these filenames do not change on edit.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      ...["/portrait.png", "/work/:file(.+\\.jpg)", "/interlude/:path*"].map(
        (source) => ({
          source,
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=604800, stale-while-revalidate=86400",
            },
          ],
        }),
      ),
    ];
  },
  // Pin the workspace root so Turbopack does not walk up into the home directory.
  turbopack: {
    root: path.resolve(process.cwd()),
    // Without this rule `@import "tailwindcss"` is left untouched, so neither
    // preflight nor any utility class is emitted.
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
