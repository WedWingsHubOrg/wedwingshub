import Image from "next/image";
import Link from "next/link";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { getPortfolioPhotoById } from "@/services/portfolio-photo-service";
import { STUDIO_DESCRIPTION } from "@/services/studio-profile-service";

export function StudioIntroductionSection() {
  const tallIntroductionPhoto = getPortfolioPhotoById("peach-rose-bridal-bouquet");
  const smallIntroductionPhoto = getPortfolioPhotoById("hands-with-rings-and-peach-roses");

  return (
    <section className="content-section studio-introduction">
      <RevealOnScroll className="studio-introduction__images">
        <div className="studio-introduction__tall-image">
          <Image src={tallIntroductionPhoto.imagePath} alt={tallIntroductionPhoto.altText} fill sizes="(max-width: 768px) 80vw, 35vw" className="cover-image" />
        </div>
        <div className="studio-introduction__small-image">
          <Image src={smallIntroductionPhoto.imagePath} alt={smallIntroductionPhoto.altText} fill sizes="(max-width: 768px) 50vw, 20vw" className="cover-image" />
        </div>
      </RevealOnScroll>

      <RevealOnScroll delayInSeconds={0.15} className="studio-introduction__text">
        <p className="eyebrow-label">Our story</p>
        <h2 className="section-heading__title">
          Every wedding is a story.
          <br />
          <em>We are here to tell yours.</em>
        </h2>
        <p className="body-paragraph">{STUDIO_DESCRIPTION}</p>
        <p className="body-paragraph">
          We blend documentary candids with fine-art portraits, so your album feels honest, timeless and unmistakably yours.
        </p>
        <Link href="/about/" className="text-link-with-line">
          Meet the team
        </Link>
      </RevealOnScroll>
    </section>
  );
}
