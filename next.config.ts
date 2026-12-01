import type { NextConfig } from "next";
import {
  RESPONSIVE_IMAGE_WIDTHS_IN_PIXELS,
  SMALL_FIXED_IMAGE_WIDTHS_IN_PIXELS,
} from "./src/image-loading/responsive-image-widths.mjs";

// Static export for Cloudflare Pages (build output: `out/`).
// Photos are pre-resized to WebP at build time by scripts/generate-optimized-images.mjs,
// and <Image> picks the right size through the custom loader below.
const nextConfiguration: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    loader: "custom",
    loaderFile: "./src/image-loading/prebuilt-optimized-image-loader.ts",
    deviceSizes: RESPONSIVE_IMAGE_WIDTHS_IN_PIXELS,
    imageSizes: SMALL_FIXED_IMAGE_WIDTHS_IN_PIXELS,
  },
};

export default nextConfiguration;
