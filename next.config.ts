import type { NextConfig } from "next";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

// Deployed on Vercel: photos are resized per device and served as AVIF/WebP by the Next.js image optimizer.
const nextConfiguration: NextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 80],
    minimumCacheTTL: ONE_YEAR_IN_SECONDS,
  },
  async headers() {
    return [
      {
        source: "/images/:imageFileName*",
        headers: [{ key: "Cache-Control", value: `public, max-age=${ONE_YEAR_IN_SECONDS}, immutable` }],
      },
    ];
  },
};

export default nextConfiguration;
