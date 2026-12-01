import type { Metadata } from "next";
import { FilterablePortfolioGallery } from "@/components/gallery/filterable-portfolio-gallery";
import { PageIntroBanner } from "@/components/shared/page-intro-banner";
import { ContactCallToActionSection } from "@/components/shared/contact-call-to-action-section";
import { getAllPortfolioPhotos, getPortfolioPhotoById } from "@/services/portfolio-photo-service";

export const metadata: Metadata = { title: "Portfolio" };

export default function PortfolioPage() {
  return (
    <>
      <PageIntroBanner
        eyebrowText="Portfolio"
        bannerTitle="Moments, in frames"
        bannerSubtitle="Couples, ceremonies, details and celebrations."
        backgroundPhoto={getPortfolioPhotoById("black-sand-beach-dance")}
      />
      <section className="content-section">
        <FilterablePortfolioGallery allPortfolioPhotos={getAllPortfolioPhotos()} />
      </section>
      <ContactCallToActionSection />
    </>
  );
}
