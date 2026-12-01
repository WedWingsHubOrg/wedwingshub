import { HeroCrossfadeSlideshow } from "@/components/home/hero-crossfade-slideshow";
import { StudioIntroductionSection } from "@/components/home/studio-introduction-section";
import { FeaturedWeddingStoriesSection } from "@/components/home/featured-wedding-stories-section";
import { ServicesOfferedSection } from "@/components/home/services-offered-section";
import { ParallaxQuoteBand } from "@/components/home/parallax-quote-band";
import { StudioStatisticsSection } from "@/components/home/studio-statistics-section";
import { CoupleTestimonialsCarousel } from "@/components/home/couple-testimonials-carousel";
import { ContactCallToActionSection } from "@/components/shared/contact-call-to-action-section";
import { getHeroSlideshowPhotos } from "@/services/portfolio-photo-service";

export default function HomePage() {
  return (
    <>
      <HeroCrossfadeSlideshow slideshowPhotos={getHeroSlideshowPhotos()} />
      <StudioIntroductionSection />
      <FeaturedWeddingStoriesSection />
      <ParallaxQuoteBand />
      <ServicesOfferedSection />
      <StudioStatisticsSection />
      <CoupleTestimonialsCarousel />
      <ContactCallToActionSection />
    </>
  );
}
