import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";

interface SectionHeadingProperties {
  eyebrowText: string;
  headingText: string;
  alignment?: "center" | "left";
}

export function SectionHeading({ eyebrowText, headingText, alignment = "center" }: SectionHeadingProperties) {
  return (
    <RevealOnScroll className={`section-heading section-heading--${alignment}`}>
      <p className="eyebrow-label">{eyebrowText}</p>
      <h2 className="section-heading__title">{headingText}</h2>
    </RevealOnScroll>
  );
}
