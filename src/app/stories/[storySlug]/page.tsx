import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { MasonryPhotoGallery } from "@/components/gallery/masonry-photo-gallery";
import { PageIntroBanner } from "@/components/shared/page-intro-banner";
import { ContactCallToActionSection } from "@/components/shared/contact-call-to-action-section";
import { getPortfolioPhotoById, getPortfolioPhotosByIds } from "@/services/portfolio-photo-service";
import { findWeddingStoryBySlug, getAllWeddingStories, getNextWeddingStory } from "@/services/wedding-stories-service";

interface WeddingStoryPageProperties {
  params: Promise<{ storySlug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllWeddingStories().map((weddingStory) => ({ storySlug: weddingStory.storySlug }));
}

export async function generateMetadata({ params }: WeddingStoryPageProperties): Promise<Metadata> {
  const { storySlug } = await params;
  const weddingStory = findWeddingStoryBySlug(storySlug);
  return weddingStory ? { title: `${weddingStory.coupleNames} — ${weddingStory.weddingLocation}`, description: weddingStory.shortSummary } : {};
}

export default async function WeddingStoryPage({ params }: WeddingStoryPageProperties) {
  const { storySlug } = await params;
  const weddingStory = findWeddingStoryBySlug(storySlug);
  if (!weddingStory) notFound();

  const nextWeddingStory = getNextWeddingStory(storySlug);

  return (
    <>
      <PageIntroBanner
        eyebrowText={`${weddingStory.weddingStyle} · ${weddingStory.weddingSeason}`}
        bannerTitle={weddingStory.coupleNames}
        bannerSubtitle={weddingStory.weddingLocation}
        backgroundPhoto={getPortfolioPhotoById(weddingStory.coverPhotoId)}
      />

      <section className="content-section narrow-text-column">
        <RevealOnScroll>
          <p className="story-lead-paragraph">{weddingStory.shortSummary}</p>
          {weddingStory.storyParagraphs.map((storyParagraph) => (
            <p key={storyParagraph.slice(0, 32)} className="body-paragraph">
              {storyParagraph}
            </p>
          ))}
        </RevealOnScroll>
      </section>

      <section className="content-section content-section--flush-top">
        <MasonryPhotoGallery galleryPhotos={getPortfolioPhotosByIds(weddingStory.galleryPhotoIds)} />
      </section>

      <section className="content-section next-story-link">
        <p className="eyebrow-label">Next story</p>
        <Link href={`/stories/${nextWeddingStory.storySlug}/`} className="next-story-link__title">
          {nextWeddingStory.coupleNames} →
        </Link>
      </section>

      <ContactCallToActionSection />
    </>
  );
}
