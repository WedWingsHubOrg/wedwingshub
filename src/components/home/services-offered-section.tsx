import Image from "next/image";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { SectionHeading } from "@/components/shared/section-heading";
import { getPortfolioPhotoById } from "@/services/portfolio-photo-service";
import { STUDIO_SERVICE_OFFERINGS } from "@/services/studio-profile-service";

export function ServicesOfferedSection() {
  return (
    <section className="content-section">
      <SectionHeading eyebrowText="What we do" headingText="Photography, films & everything in between" />
      <div className="services-grid">
        {STUDIO_SERVICE_OFFERINGS.map((serviceOffering, servicePosition) => {
          const servicePhoto = getPortfolioPhotoById(serviceOffering.photoId);
          return (
            <RevealOnScroll key={serviceOffering.serviceTitle} delayInSeconds={servicePosition * 0.12} className="service-card">
              <div className="service-card__image-frame">
                <Image src={servicePhoto.imagePath} alt={servicePhoto.altText} fill sizes="(max-width: 768px) 100vw, 33vw" className="cover-image" />
              </div>
              <p className="service-card__number">0{servicePosition + 1}</p>
              <h3 className="service-card__title">{serviceOffering.serviceTitle}</h3>
              <p className="body-paragraph">{serviceOffering.serviceDescription}</p>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
