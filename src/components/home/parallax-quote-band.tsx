import { ParallaxBackgroundImage } from "@/components/animation/parallax-background-image";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { getPortfolioPhotoById } from "@/services/portfolio-photo-service";

export function ParallaxQuoteBand() {
  return (
    <section className="parallax-quote-band">
      <ParallaxBackgroundImage portfolioPhoto={getPortfolioPhotoById("confetti-recessional")} parallaxStrengthInPercent={18} />
      <div className="dark-image-overlay" />
      <RevealOnScroll className="parallax-quote-band__content">
        <p className="eyebrow-label eyebrow-label--light">Lifetime memories · Quality · Professionalism</p>
        <blockquote className="parallax-quote-band__quote">
          “We don’t just take photographs. We keep the feeling of the day alive.”
        </blockquote>
      </RevealOnScroll>
    </section>
  );
}
