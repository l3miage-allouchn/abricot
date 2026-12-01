import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind CSS v4 est compilé par Turbopack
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
