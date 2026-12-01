"use client";

import { motion } from "framer-motion";
import type { PortfolioPhoto } from "@/services/service-types";
import { ParallaxBackgroundImage } from "@/components/animation/parallax-background-image";
import { SMOOTH_EASING_CURVE } from "@/components/animation/reveal-on-scroll";

interface PageIntroBannerProperties {
  eyebrowText: string;
  bannerTitle: string;
  bannerSubtitle?: string;
  backgroundPhoto: PortfolioPhoto;
}

export function PageIntroBanner({ eyebrowText, bannerTitle, bannerSubtitle, backgroundPhoto }: PageIntroBannerProperties) {
  return (
    <section className="page-intro-banner">
      <ParallaxBackgroundImage portfolioPhoto={backgroundPhoto} parallaxStrengthInPercent={12} loadWithPriority />
      <div className="dark-image-overlay" />
      <motion.div
        className="page-intro-banner__content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease: SMOOTH_EASING_CURVE }}
      >
        <p className="eyebrow-label eyebrow-label--light">{eyebrowText}</p>
        <h1 className="page-intro-banner__title">{bannerTitle}</h1>
        {bannerSubtitle && <p className="page-intro-banner__subtitle">{bannerSubtitle}</p>}
      </motion.div>
    </section>
  );
}
