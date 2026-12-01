import type { Metadata } from "next";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { PageIntroBanner } from "@/components/shared/page-intro-banner";
import { WeddingStoryCard } from "@/components/shared/wedding-story-card";
import { ContactCallToActionSection } from "@/components/shared/contact-call-to-action-section";
import { getAllWeddingStories } from "@/services/wedding-stories-service";
import { getPortfolioPhotoById } from "@/services/portfolio-photo-service";

export const metadata: Metadata = { title: "Wedding Stories" };

export default function WeddingStoriesListingPage() {
  return (
    <>
      <PageIntroBanner
        eyebrowText="Stories"
        bannerTitle="Love stories we have told"
        bannerSubtitle="Each wedding, explained through our creativity and vision."
        backgroundPhoto={getPortfolioPhotoById("first-kiss-among-friends")}
      />
      <section className="content-section">
        <div className="wedding-story-grid wedding-story-grid--two-columns">
          {getAllWeddingStories().map((weddingStory, storyPosition) => (
            <RevealOnScroll key={weddingStory.storySlug} delayInSeconds={(storyPosition % 2) * 0.15}>
              <WeddingStoryCard weddingStory={weddingStory} />
            </RevealOnScroll>
          ))}
        </div>
      </section>
      <ContactCallToActionSection />
    </>
  );
}
