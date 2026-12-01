import type {
  CoupleTestimonial,
  NavigationLink,
  SocialMediaLink,
  StudioContactDetails,
  StudioServiceOffering,
  StudioStatistic,
} from "./service-types";

export const STUDIO_NAME = "WedWingsHub";
export const STUDIO_TAGLINE = "Wedding stories, told with wings";
export const STUDIO_DESCRIPTION =
  "WedWingsHub is a wedding photography and film studio capturing honest, cinematic love stories across India and beyond.";

// Replace with your real contact details before going live.
export const STUDIO_CONTACT_DETAILS: StudioContactDetails = {
  emailAddress: "hello@wedwingshub.com",
  phoneNumberForDisplay: "+91 98765 43210",
  whatsappNumberDigitsOnly: "919876543210",
  studioAddress: "Bengaluru, India — available worldwide",
};

export const SITE_NAVIGATION_LINKS: NavigationLink[] = [
  { linkLabel: "Home", linkHref: "/" },
  { linkLabel: "Stories", linkHref: "/stories/" },
  { linkLabel: "Portfolio", linkHref: "/portfolio/" },
  { linkLabel: "About", linkHref: "/about/" },
  { linkLabel: "Contact", linkHref: "/contact/" },
];

export const SOCIAL_MEDIA_LINKS: SocialMediaLink[] = [
  { platformName: "Instagram", profileUrl: "https://instagram.com/" },
  { platformName: "YouTube", profileUrl: "https://youtube.com/" },
  { platformName: "Facebook", profileUrl: "https://facebook.com/" },
  { platformName: "Pinterest", profileUrl: "https://pinterest.com/" },
];

export const STUDIO_SERVICE_OFFERINGS: StudioServiceOffering[] = [
  {
    serviceTitle: "Wedding Photography",
    serviceDescription: "Candid, editorial and traditional coverage of every ritual — the big moments and the quiet in-betweens.",
    photoId: "first-kiss-among-friends",
  },
  {
    serviceTitle: "Cinematic Films",
    serviceDescription: "Story-driven wedding films and teasers, scored and graded to feel like the day felt.",
    photoId: "black-and-white-veil-kiss",
  },
  {
    serviceTitle: "Pre-Wedding Shoots",
    serviceDescription: "Relaxed, location-led portrait sessions that help you get comfortable in front of the camera.",
    photoId: "veiled-embrace-in-wheat-field",
  },
];

export const STUDIO_STATISTICS: StudioStatistic[] = [
  { statisticLabel: "Weddings captured", statisticValue: 350, statisticSuffix: "+" },
  { statisticLabel: "Cities travelled", statisticValue: 40, statisticSuffix: "+" },
  { statisticLabel: "Years of storytelling", statisticValue: 9, statisticSuffix: "" },
  { statisticLabel: "Happy couples", statisticValue: 100, statisticSuffix: "%" },
];

export const COUPLE_TESTIMONIALS: CoupleTestimonial[] = [
  {
    coupleNames: "Aanya & Rohan",
    weddingLocation: "Udaipur",
    testimonialQuote:
      "We barely noticed them during the wedding, and then the photos arrived and we cried all over again. They captured our families exactly as they are.",
  },
  {
    coupleNames: "Meera & Arjun",
    weddingLocation: "Kovalam",
    testimonialQuote:
      "Calm, kind and ridiculously talented. Our film feels like a movie we want to watch every anniversary.",
  },
  {
    coupleNames: "Sara & Kabir",
    weddingLocation: "Coorg",
    testimonialQuote:
      "They understood the mood we wanted without us having to explain it. Every frame feels like us.",
  },
];

export const STUDIO_ABOUT_PARAGRAPHS: string[] = [
  "We started WedWingsHub with one belief: a wedding album should feel like the day itself — not a list of poses. So we watch, we wait, and we let real moments unfold.",
  "Our team of photographers and filmmakers travels wherever love takes us, from palace courtyards to quiet beaches. We keep our crew small, our presence gentle, and our eye on the details you will want to remember in forty years.",
  "Every couple gets a story that is theirs alone — carefully edited, beautifully colour-graded and delivered as an heirloom.",
];
