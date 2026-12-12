import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true, // для статического экспорта (нет серверного оптимизатора)
    remotePatterns: [
      // Домены, откуда API будет отдавать изображения проектов.
      // Учитываются только когда unoptimized: false (после перехода на сервер).
      { protocol: "https", hostname: "domocentrsar.ru" },
      { protocol: "https", hostname: "api.domocentrsar.ru" },
      { protocol: "https", hostname: "domocentr.pro" },
    ],
  },
  trailingSlash: true,
  experimental: {
    agentFeedback: true,
  },
  reactCompiler: true,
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
