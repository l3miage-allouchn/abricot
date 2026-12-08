import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Empêche `next dev` de générer un fichier AGENTS.md dans le projet
  agentRules: false,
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
