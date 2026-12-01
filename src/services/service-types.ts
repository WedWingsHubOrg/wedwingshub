export type PortfolioCategory = "Couples" | "Ceremonies" | "Details" | "Celebrations";

export interface PortfolioPhoto {
  photoId: string;
  imagePath: string;
  altText: string;
  widthInPixels: number;
  heightInPixels: number;
  portfolioCategory: PortfolioCategory;
}

export interface WeddingStory {
  storySlug: string;
  coupleNames: string;
  weddingLocation: string;
  weddingStyle: string;
  weddingSeason: string;
  coverPhotoId: string;
  shortSummary: string;
  storyParagraphs: string[];
  galleryPhotoIds: string[];
}

export interface StudioServiceOffering {
  serviceTitle: string;
  serviceDescription: string;
  photoId: string;
}

export interface CoupleTestimonial {
  coupleNames: string;
  weddingLocation: string;
  testimonialQuote: string;
}

export interface StudioStatistic {
  statisticLabel: string;
  statisticValue: number;
  statisticSuffix: string;
}

export interface NavigationLink {
  linkLabel: string;
  linkHref: string;
}

export interface SocialMediaLink {
  platformName: string;
  profileUrl: string;
}

export interface StudioContactDetails {
  emailAddress: string;
  phoneNumberForDisplay: string;
  whatsappNumberDigitsOnly: string;
  studioAddress: string;
}
