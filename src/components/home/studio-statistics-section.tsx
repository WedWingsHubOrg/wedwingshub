import { AnimatedNumberCounter } from "@/components/animation/animated-number-counter";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { STUDIO_STATISTICS } from "@/services/studio-profile-service";

export function StudioStatisticsSection() {
  return (
    <section className="content-section studio-statistics">
      {STUDIO_STATISTICS.map((studioStatistic, statisticPosition) => (
        <RevealOnScroll key={studioStatistic.statisticLabel} delayInSeconds={statisticPosition * 0.1} className="studio-statistics__item">
          <p className="studio-statistics__value">
            <AnimatedNumberCounter targetValue={studioStatistic.statisticValue} valueSuffix={studioStatistic.statisticSuffix} />
          </p>
          <p className="eyebrow-label">{studioStatistic.statisticLabel}</p>
        </RevealOnScroll>
      ))}
    </section>
  );
}
