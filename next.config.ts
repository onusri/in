import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "ik.imagekit.io" }],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/shop/mekhela-sador", destination: "/collections", permanent: true },
      { source: "/shop/bridal-outfits", destination: "/collections/bridal", permanent: true },
      {
        source: "/product/ivory-gold-mekhela-sador",
        destination: "/collections/bridal",
        permanent: true,
      },
      {
        source: "/product/red-bridal-mekhela-sador",
        destination: "/collections/bridal",
        permanent: true,
      },
      {
        source: "/product/bridal-ensemble",
        destination: "/collections/bridal",
        permanent: true,
      },
      {
        source: "/product/copper-bridal-set",
        destination: "/collections/bridal",
        permanent: true,
      },
      {
        source: "/collections/copper-bridal-sets",
        destination: "/collections/bridal",
        permanent: true,
      },
      {
        source: "/product/kesaxun-bridal-set",
        destination: "/collections/bridal",
        permanent: true,
      },
      {
        source: "/collections/kesaxun",
        destination: "/collections/bridal",
        permanent: true,
      },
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
