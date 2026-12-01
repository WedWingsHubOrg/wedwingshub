import type { PortfolioCategory, PortfolioPhoto } from "./service-types";

// Placeholder photos (Unsplash license) stored in /public/images.
// Replace these files with your own work, keeping the same shape of data.
const LANDSCAPE = { widthInPixels: 1800, heightInPixels: 1200 };
const PORTRAIT = { widthInPixels: 1800, heightInPixels: 2700 };

function createPortfolioPhoto(
  photoId: string,
  altText: string,
  portfolioCategory: PortfolioCategory,
  photoDimensions: { widthInPixels: number; heightInPixels: number },
): PortfolioPhoto {
  return { photoId, imagePath: `/images/${photoId}.jpg`, altText, portfolioCategory, ...photoDimensions };
}

const ALL_PORTFOLIO_PHOTOS: PortfolioPhoto[] = [
  createPortfolioPhoto("golden-hour-couple-with-bouquet", "Couple holding a bouquet in warm golden light", "Couples", LANDSCAPE),
  createPortfolioPhoto("beach-embrace-with-long-veil", "Bride and groom embracing on a beach with a long veil", "Couples", PORTRAIT),
  createPortfolioPhoto("traditional-mandap-ceremony", "Traditional mandap ceremony under a chandelier", "Ceremonies", LANDSCAPE),
  createPortfolioPhoto("golden-wedding-rings", "Two golden wedding rings", "Details", LANDSCAPE),
  createPortfolioPhoto("first-kiss-among-friends", "Couple sharing a kiss surrounded by friends", "Celebrations", PORTRAIT),
  createPortfolioPhoto("lakeside-autumn-couple", "Smiling couple by a lake in autumn", "Couples", LANDSCAPE),
  createPortfolioPhoto("peach-rose-bridal-bouquet", "Bridal bouquet of peach roses", "Details", PORTRAIT),
  createPortfolioPhoto("balloon-celebration-by-the-pool", "Couple releasing balloons by the pool", "Celebrations", { widthInPixels: 1800, heightInPixels: 1202 }),
  createPortfolioPhoto("black-and-white-veil-kiss", "Black and white kiss under a flowing veil", "Couples", { widthInPixels: 1800, heightInPixels: 1050 }),
  createPortfolioPhoto("garden-ceremony-chairs", "Decorated chairs for the couple in a garden", "Ceremonies", LANDSCAPE),
  createPortfolioPhoto("veiled-embrace-in-wheat-field", "Veiled embrace in a wheat field at sunset", "Couples", { widthInPixels: 1800, heightInPixels: 2536 }),
  createPortfolioPhoto("hands-with-rings-and-peach-roses", "Hands with wedding rings over peach roses", "Details", LANDSCAPE),
  createPortfolioPhoto("confetti-recessional", "Guests throwing confetti over the newlyweds", "Celebrations", LANDSCAPE),
  createPortfolioPhoto("bridal-gown-by-the-window", "Bridal gown displayed by a bright window", "Details", PORTRAIT),
  createPortfolioPhoto("couple-walking-the-highlands", "Couple walking across the highlands", "Couples", LANDSCAPE),
  createPortfolioPhoto("rings-on-pink-peony", "Wedding rings resting on a pink peony", "Details", LANDSCAPE),
  createPortfolioPhoto("black-sand-beach-dance", "Couple dancing on a black sand beach", "Couples", LANDSCAPE),
  createPortfolioPhoto("bouquet-against-the-hills", "Bride raising her bouquet against green hills", "Ceremonies", { widthInPixels: 1800, heightInPixels: 1202 }),
  createPortfolioPhoto("holding-hands-shadows", "Couple holding hands with long shadows", "Couples", LANDSCAPE),
  createPortfolioPhoto("mr-and-mrs-wooden-sign", "Rustic Mr and Mrs wooden sign", "Details", LANDSCAPE),
  createPortfolioPhoto("bride-and-groom-with-bouquet", "Bride and groom standing with a bouquet", "Ceremonies", { widthInPixels: 1800, heightInPixels: 1202 }),
];

const PORTFOLIO_PHOTOS_BY_ID = new Map(ALL_PORTFOLIO_PHOTOS.map((portfolioPhoto) => [portfolioPhoto.photoId, portfolioPhoto]));

export const PORTFOLIO_CATEGORY_FILTER_OPTIONS: Array<PortfolioCategory | "All"> = [
  "All",
  "Couples",
  "Ceremonies",
  "Details",
  "Celebrations",
];

export function getAllPortfolioPhotos(): PortfolioPhoto[] {
  return ALL_PORTFOLIO_PHOTOS;
}

export function getPortfolioPhotoById(photoId: string): PortfolioPhoto {
  const matchingPortfolioPhoto = PORTFOLIO_PHOTOS_BY_ID.get(photoId);
  if (!matchingPortfolioPhoto) {
    throw new Error(`Unknown portfolio photo id: ${photoId}`);
  }
  return matchingPortfolioPhoto;
}

export function getPortfolioPhotosByIds(photoIds: string[]): PortfolioPhoto[] {
  return photoIds.map(getPortfolioPhotoById);
}

export function getHeroSlideshowPhotos(): PortfolioPhoto[] {
  return getPortfolioPhotosByIds([
    "golden-hour-couple-with-bouquet",
    "traditional-mandap-ceremony",
    "black-sand-beach-dance",
    "lakeside-autumn-couple",
    "couple-walking-the-highlands",
  ]);
}
