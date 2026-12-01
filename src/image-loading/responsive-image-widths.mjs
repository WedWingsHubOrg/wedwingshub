// Single source of truth for the image widths generated at build time and requested by <Image>.
export const RESPONSIVE_IMAGE_WIDTHS_IN_PIXELS = [480, 828, 1200, 1800];
export const SMALL_FIXED_IMAGE_WIDTHS_IN_PIXELS = [256];
export const ALL_GENERATED_IMAGE_WIDTHS_IN_PIXELS = [
  ...SMALL_FIXED_IMAGE_WIDTHS_IN_PIXELS,
  ...RESPONSIVE_IMAGE_WIDTHS_IN_PIXELS,
];

export const ORIGINAL_IMAGES_PUBLIC_FOLDER = "/images/";
export const OPTIMIZED_IMAGES_PUBLIC_FOLDER = "/optimized-images/";

export function buildOptimizedImageFileName(originalFileNameWithoutExtension, widthInPixels) {
  return `${originalFileNameWithoutExtension}-${widthInPixels}w.webp`;
}
