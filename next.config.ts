import type { NextConfig } from "next";

// Static export so the site can be uploaded to Hostinger shared hosting as plain files (the `out/` folder).
const nextConfiguration: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfiguration;
