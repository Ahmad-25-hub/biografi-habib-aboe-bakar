import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Kualitas yang diizinkan untuk next/image (wajib dideklarasikan sejak Next.js 16).
    qualities: [70, 80, 90],
    formats: ["image/avif", "image/webp"],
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
