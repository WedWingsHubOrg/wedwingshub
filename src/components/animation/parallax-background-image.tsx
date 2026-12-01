"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { PortfolioPhoto } from "@/services/service-types";

interface ParallaxBackgroundImageProperties {
  portfolioPhoto: PortfolioPhoto;
  parallaxStrengthInPercent?: number;
  loadWithPriority?: boolean;
}

// Fills its positioned parent and drifts the photo slower than the page scroll.
export function ParallaxBackgroundImage({
  portfolioPhoto,
  parallaxStrengthInPercent = 15,
  loadWithPriority = false,
}: ParallaxBackgroundImageProperties) {
  const parallaxContainerReference = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: parallaxContainerReference, offset: ["start end", "end start"] });
  const verticalShift = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${parallaxStrengthInPercent}%`, `${parallaxStrengthInPercent}%`],
  );

  return (
    <div ref={parallaxContainerReference} className="parallax-background-image">
      <motion.div className="parallax-background-image__moving-layer" style={{ y: verticalShift }}>
        <Image
          src={portfolioPhoto.imagePath}
          alt={portfolioPhoto.altText}
          fill
          sizes="100vw"
          preload={loadWithPriority}
          quality={70}
          className="cover-image"
        />
      </motion.div>
    </div>
  );
}
