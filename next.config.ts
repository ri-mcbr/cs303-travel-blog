import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  compiler: {
    styledComponents: true,
  },

  // added by Teague: photos uploaded through server actions (with 1MB default limit)
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    },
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