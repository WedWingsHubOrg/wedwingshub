// Resizes every photo in public/images into WebP files at each responsive width (public/optimized-images).
// Runs automatically before `npm run dev` and `npm run build`; unchanged photos are skipped.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import {
  ALL_GENERATED_IMAGE_WIDTHS_IN_PIXELS,
  buildOptimizedImageFileName,
} from "../src/image-loading/responsive-image-widths.mjs";

const PROJECT_ROOT_FOLDER = path.resolve(import.meta.dirname, "..");
const ORIGINAL_IMAGES_FOLDER = path.join(PROJECT_ROOT_FOLDER, "public", "images");
const OPTIMIZED_IMAGES_FOLDER = path.join(PROJECT_ROOT_FOLDER, "public", "optimized-images");
const SUPPORTED_ORIGINAL_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const WEBP_QUALITY = 74;

async function optimizedFileIsUpToDate(originalFilePath, optimizedFilePath) {
  try {
    const [originalFileStats, optimizedFileStats] = await Promise.all([stat(originalFilePath), stat(optimizedFilePath)]);
    return optimizedFileStats.mtimeMs >= originalFileStats.mtimeMs;
  } catch {
    return false;
  }
}

async function generateOptimizedVersionsOfPhoto(originalFileName) {
  const originalFilePath = path.join(ORIGINAL_IMAGES_FOLDER, originalFileName);
  const originalFileNameWithoutExtension = path.parse(originalFileName).name;
  let numberOfFilesWritten = 0;

  for (const targetWidthInPixels of ALL_GENERATED_IMAGE_WIDTHS_IN_PIXELS) {
    const optimizedFilePath = path.join(
      OPTIMIZED_IMAGES_FOLDER,
      buildOptimizedImageFileName(originalFileNameWithoutExtension, targetWidthInPixels),
    );
    if (await optimizedFileIsUpToDate(originalFilePath, optimizedFilePath)) continue;
    await sharp(originalFilePath)
      .rotate()
      .resize({ width: targetWidthInPixels, withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY, effort: 5 })
      .toFile(optimizedFilePath);
    numberOfFilesWritten += 1;
  }
  return numberOfFilesWritten;
}

async function generateAllOptimizedImages() {
  await mkdir(OPTIMIZED_IMAGES_FOLDER, { recursive: true });
  const originalFileNames = (await readdir(ORIGINAL_IMAGES_FOLDER)).filter((fileName) =>
    SUPPORTED_ORIGINAL_EXTENSIONS.has(path.extname(fileName).toLowerCase()),
  );
  const filesWrittenPerPhoto = await Promise.all(originalFileNames.map(generateOptimizedVersionsOfPhoto));
  const totalFilesWritten = filesWrittenPerPhoto.reduce((runningTotal, fileCount) => runningTotal + fileCount, 0);
  console.log(`Optimized images: ${originalFileNames.length} photos, ${totalFilesWritten} files written.`);
}

await generateAllOptimizedImages();
