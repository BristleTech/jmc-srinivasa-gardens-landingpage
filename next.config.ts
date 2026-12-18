import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Lets a Cloudflare quick tunnel load dev-server assets when sharing the local site.
  allowedDevOrigins: ["*.trycloudflare.com"],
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
