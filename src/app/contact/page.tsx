import type { Metadata } from "next";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { WeddingEnquiryForm } from "@/components/contact/wedding-enquiry-form";
import { PageIntroBanner } from "@/components/shared/page-intro-banner";
import { getPortfolioPhotoById } from "@/services/portfolio-photo-service";
import { SOCIAL_MEDIA_LINKS, STUDIO_CONTACT_DETAILS } from "@/services/studio-profile-service";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageIntroBanner
        eyebrowText="Contact"
        bannerTitle="Let’s talk about your day"
        bannerSubtitle="We take a limited number of weddings each year."
        backgroundPhoto={getPortfolioPhotoById("garden-ceremony-chairs")}
      />
      <section className="content-section contact-split-layout">
        <RevealOnScroll>
          <p className="eyebrow-label">Get in touch</p>
          <h2 className="section-heading__title">
            Connect with <em>WedWingsHub</em>
          </h2>
          <ul className="contact-details-list">
            <li>
              <a href={`mailto:${STUDIO_CONTACT_DETAILS.emailAddress}`}>{STUDIO_CONTACT_DETAILS.emailAddress}</a>
            </li>
            <li>{STUDIO_CONTACT_DETAILS.phoneNumberForDisplay}</li>
            <li>{STUDIO_CONTACT_DETAILS.studioAddress}</li>
          </ul>
          <p className="eyebrow-label">Socials</p>
          <ul className="contact-details-list contact-details-list--inline">
            {SOCIAL_MEDIA_LINKS.map((socialMediaLink) => (
              <li key={socialMediaLink.platformName}>
                <a href={socialMediaLink.profileUrl} target="_blank" rel="noopener noreferrer">
                  {socialMediaLink.platformName}
                </a>
              </li>
            ))}
          </ul>
        </RevealOnScroll>
        <RevealOnScroll delayInSeconds={0.15}>
          <WeddingEnquiryForm />
        </RevealOnScroll>
      </section>
    </>
  );
}
