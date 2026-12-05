import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/root-canal", destination: "/root-canal-treatment-pitampura/", permanent: true },
      { source: "/consultation", destination: "/book/", permanent: true },
      { source: "/full-mouth-rehabilitation", destination: "/full-mouth-rehabilitation-pitampura/", permanent: true },
    ];
  },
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
