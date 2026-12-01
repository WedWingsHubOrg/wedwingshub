import type { Metadata } from "next";
import Image from "next/image";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { ServicesOfferedSection } from "@/components/home/services-offered-section";
import { StudioStatisticsSection } from "@/components/home/studio-statistics-section";
import { PageIntroBanner } from "@/components/shared/page-intro-banner";
import { ContactCallToActionSection } from "@/components/shared/contact-call-to-action-section";
import { getPortfolioPhotoById } from "@/services/portfolio-photo-service";
import { STUDIO_ABOUT_PARAGRAPHS } from "@/services/studio-profile-service";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const aboutPortraitPhoto = getPortfolioPhotoById("bridal-gown-by-the-window");

  return (
    <>
      <PageIntroBanner
        eyebrowText="About us"
        bannerTitle="Storytellers at heart"
        backgroundPhoto={getPortfolioPhotoById("couple-walking-the-highlands")}
      />
      <section className="content-section about-split-layout">
        <RevealOnScroll className="about-split-layout__image">
          <Image src={aboutPortraitPhoto.imagePath} alt={aboutPortraitPhoto.altText} fill sizes="(max-width: 768px) 100vw, 40vw" className="cover-image" />
        </RevealOnScroll>
        <RevealOnScroll delayInSeconds={0.15}>
          <p className="eyebrow-label">Who we are</p>
          <h2 className="section-heading__title">
            Honest moments, <em>beautifully kept.</em>
          </h2>
          {STUDIO_ABOUT_PARAGRAPHS.map((aboutParagraph) => (
            <p key={aboutParagraph.slice(0, 32)} className="body-paragraph">
              {aboutParagraph}
            </p>
          ))}
        </RevealOnScroll>
      </section>
      <StudioStatisticsSection />
      <ServicesOfferedSection />
      <ContactCallToActionSection />
    </>
  );
}
