import Link from "next/link";
import { ParallaxBackgroundImage } from "@/components/animation/parallax-background-image";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { getPortfolioPhotoById } from "@/services/portfolio-photo-service";

export function ContactCallToActionSection() {
  return (
    <section className="contact-call-to-action">
      <ParallaxBackgroundImage portfolioPhoto={getPortfolioPhotoById("golden-hour-couple-with-bouquet")} />
      <div className="dark-image-overlay" />
      <RevealOnScroll className="contact-call-to-action__content">
        <p className="eyebrow-label eyebrow-label--light">Let’s create something beautiful</p>
        <h2 className="contact-call-to-action__title">Tell us about your wedding</h2>
        <Link href="/contact/" className="outline-button outline-button--light">
          Check availability
        </Link>
      </RevealOnScroll>
    </section>
  );
}
