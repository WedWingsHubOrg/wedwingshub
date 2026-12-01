import type { WeddingStory } from "./service-types";

// Sample stories — edit names, text and photo ids to publish your real weddings.
const ALL_WEDDING_STORIES: WeddingStory[] = [
  {
    storySlug: "aanya-and-rohan-udaipur",
    coupleNames: "Aanya & Rohan",
    weddingLocation: "Udaipur, Rajasthan",
    weddingStyle: "Royal Palace Wedding",
    weddingSeason: "December",
    coverPhotoId: "traditional-mandap-ceremony",
    shortSummary: "Three days of marigolds, lake breeze and a mandap glowing under crystal chandeliers.",
    storyParagraphs: [
      "Aanya and Rohan wanted their wedding to feel like a family reunion that happened to take place in a palace. Every ritual was unhurried, every embrace was real, and we simply stayed close enough to catch it all.",
      "From the haldi in the courtyard to the pheras under the chandelier, the light kept changing and so did the mood — playful, emotional, and finally, gloriously loud on the dance floor.",
    ],
    galleryPhotoIds: [
      "traditional-mandap-ceremony",
      "golden-wedding-rings",
      "first-kiss-among-friends",
      "hands-with-rings-and-peach-roses",
      "confetti-recessional",
      "peach-rose-bridal-bouquet",
    ],
  },
  {
    storySlug: "meera-and-arjun-kovalam",
    coupleNames: "Meera & Arjun",
    weddingLocation: "Kovalam, Kerala",
    weddingStyle: "Beach Destination Wedding",
    weddingSeason: "February",
    coverPhotoId: "beach-embrace-with-long-veil",
    shortSummary: "A barefoot ceremony by the Arabian Sea, with a veil that refused to stay still.",
    storyParagraphs: [
      "The wind was the uninvited guest who made everything better. Meera's veil danced through every frame while Arjun tried — and failed — to keep a straight face during the vows.",
      "We spent the last hour of daylight walking the shoreline with them, letting the waves and the quiet do the talking.",
    ],
    galleryPhotoIds: [
      "beach-embrace-with-long-veil",
      "black-sand-beach-dance",
      "holding-hands-shadows",
      "rings-on-pink-peony",
      "black-and-white-veil-kiss",
    ],
  },
  {
    storySlug: "sara-and-kabir-coorg",
    coupleNames: "Sara & Kabir",
    weddingLocation: "Coorg, Karnataka",
    weddingStyle: "Hillside Garden Wedding",
    weddingSeason: "October",
    coverPhotoId: "couple-walking-the-highlands",
    shortSummary: "Misty coffee estates, an intimate guest list and a garden ceremony among the hills.",
    storyParagraphs: [
      "Sara and Kabir invited only the people who had shaped them. The result was an afternoon so intimate it felt like we were photographing a conversation.",
      "After the ceremony we chased the last of the mist across the estate, ending in a golden field just as the sun dipped behind the hills.",
    ],
    galleryPhotoIds: [
      "couple-walking-the-highlands",
      "garden-ceremony-chairs",
      "bouquet-against-the-hills",
      "veiled-embrace-in-wheat-field",
      "mr-and-mrs-wooden-sign",
      "bride-and-groom-with-bouquet",
    ],
  },
  {
    storySlug: "nisha-and-dev-lonavala",
    coupleNames: "Nisha & Dev",
    weddingLocation: "Lonavala, Maharashtra",
    weddingStyle: "Lakeside Celebration",
    weddingSeason: "November",
    coverPhotoId: "lakeside-autumn-couple",
    shortSummary: "Autumn colours, a lakeside vow exchange and a sky full of balloons.",
    storyParagraphs: [
      "Nisha planned every detail; Dev planned every surprise. The balloon release at sunset was his secret — and her reaction is one of our favourite frames of the year.",
      "The evening slipped from portraits by the water into a candle-lit dinner where the speeches had everyone laughing through tears.",
    ],
    galleryPhotoIds: [
      "lakeside-autumn-couple",
      "balloon-celebration-by-the-pool",
      "golden-hour-couple-with-bouquet",
      "bridal-gown-by-the-window",
      "hands-with-rings-and-peach-roses",
    ],
  },
];

export function getAllWeddingStories(): WeddingStory[] {
  return ALL_WEDDING_STORIES;
}

export function getFeaturedWeddingStories(numberOfStoriesToFeature = 3): WeddingStory[] {
  return ALL_WEDDING_STORIES.slice(0, numberOfStoriesToFeature);
}

export function findWeddingStoryBySlug(storySlug: string): WeddingStory | undefined {
  return ALL_WEDDING_STORIES.find((weddingStory) => weddingStory.storySlug === storySlug);
}

export function getNextWeddingStory(currentStorySlug: string): WeddingStory {
  const currentStoryIndex = ALL_WEDDING_STORIES.findIndex((weddingStory) => weddingStory.storySlug === currentStorySlug);
  return ALL_WEDDING_STORIES[(currentStoryIndex + 1) % ALL_WEDDING_STORIES.length];
}
