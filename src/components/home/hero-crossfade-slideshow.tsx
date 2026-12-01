"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { PortfolioPhoto } from "@/services/service-types";
import { STUDIO_NAME, STUDIO_TAGLINE } from "@/services/studio-profile-service";
import { SMOOTH_EASING_CURVE } from "@/components/animation/reveal-on-scroll";

const SLIDE_DURATION_IN_MILLISECONDS = 6000;

export function HeroCrossfadeSlideshow({ slideshowPhotos }: { slideshowPhotos: PortfolioPhoto[] }) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    const slideTimer = window.setTimeout(
      () => setActiveSlideIndex((activeSlideIndex + 1) % slideshowPhotos.length),
      SLIDE_DURATION_IN_MILLISECONDS,
    );
    return () => window.clearTimeout(slideTimer);
  }, [activeSlideIndex, slideshowPhotos.length]);

  const activeSlidePhoto = slideshowPhotos[activeSlideIndex];
  const upcomingSlidePhoto = slideshowPhotos[(activeSlideIndex + 1) % slideshowPhotos.length];

  return (
    <section className="hero-slideshow" aria-label="Featured wedding photographs">
      <AnimatePresence initial={false}>
        <motion.div
          key={activeSlidePhoto.photoId}
          className="hero-slideshow__slide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        >
          <motion.div
            className="hero-slideshow__ken-burns-layer"
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: (SLIDE_DURATION_IN_MILLISECONDS + 1800) / 1000, ease: "linear" }}
          >
            <Image
              src={activeSlidePhoto.imagePath}
              alt={activeSlidePhoto.altText}
              fill
              sizes="100vw"
              preload={activeSlideIndex === 0}
              quality={80}
              className="cover-image"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Fetches the next slide in the background so the crossfade never waits on the network. */}
      <div className="hero-slideshow__upcoming-slide-preloader" aria-hidden="true">
        <Image src={upcomingSlidePhoto.imagePath} alt="" fill sizes="100vw" quality={80} loading="eager" />
      </div>

      <div className="dark-image-overlay dark-image-overlay--gradient" />

      <div className="hero-slideshow__content">
        <motion.p
          className="eyebrow-label eyebrow-label--light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: SMOOTH_EASING_CURVE }}
        >
          Wedding Photography & Films
        </motion.p>
        <h1 className="hero-slideshow__title">
          <motion.span
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ delay: 0.5, duration: 1.6, ease: SMOOTH_EASING_CURVE }}
          >
            {STUDIO_NAME}
          </motion.span>
        </h1>
        <motion.p
          className="hero-slideshow__tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1.2 }}
        >
          {STUDIO_TAGLINE}
        </motion.p>
      </div>

      <div className="hero-slideshow__progress-indicators">
        {slideshowPhotos.map((slideshowPhoto, slidePosition) => (
          <button
            key={slideshowPhoto.photoId}
            type="button"
            aria-label={`Show slide ${slidePosition + 1}`}
            className={`hero-slideshow__indicator ${slidePosition === activeSlideIndex ? "hero-slideshow__indicator--active" : ""}`}
            onClick={() => setActiveSlideIndex(slidePosition)}
          />
        ))}
      </div>

      <div className="hero-slideshow__scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero-slideshow__scroll-line" />
      </div>
    </section>
  );
}
