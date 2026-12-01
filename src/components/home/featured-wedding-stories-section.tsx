import Link from "next/link";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { SectionHeading } from "@/components/shared/section-heading";
import { WeddingStoryCard } from "@/components/shared/wedding-story-card";
import { getFeaturedWeddingStories } from "@/services/wedding-stories-service";

export function FeaturedWeddingStoriesSection() {
  const featuredWeddingStories = getFeaturedWeddingStories();

  return (
    <section className="content-section content-section--tinted">
      <SectionHeading eyebrowText="Stories from WedWingsHub" headingText="Recent love stories" />
      <div className="wedding-story-grid">
        {featuredWeddingStories.map((weddingStory, storyPosition) => (
          <RevealOnScroll key={weddingStory.storySlug} delayInSeconds={storyPosition * 0.12}>
            <WeddingStoryCard weddingStory={weddingStory} />
          </RevealOnScroll>
        ))}
      </div>
      <div className="centered-action">
        <Link href="/stories/" className="outline-button">
          View all stories
        </Link>
      </div>
    </section>
  );
}
