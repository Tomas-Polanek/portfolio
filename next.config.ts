import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 for project screenshots (small UI text blurs at the default 75).
    qualities: [75, 90],
    // Screenshots of repositories opted in with the `portfolio` topic (src/lib/projects.ts).
    remotePatterns: [{ protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/Tomas-Polanek/**" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
