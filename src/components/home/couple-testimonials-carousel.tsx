"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { COUPLE_TESTIMONIALS } from "@/services/studio-profile-service";
import { SectionHeading } from "@/components/shared/section-heading";
import { SMOOTH_EASING_CURVE } from "@/components/animation/reveal-on-scroll";

const TESTIMONIAL_ROTATION_INTERVAL_IN_MILLISECONDS = 7000;

export function CoupleTestimonialsCarousel() {
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);

  useEffect(() => {
    const rotationTimer = window.setTimeout(
      () => setActiveTestimonialIndex((activeTestimonialIndex + 1) % COUPLE_TESTIMONIALS.length),
      TESTIMONIAL_ROTATION_INTERVAL_IN_MILLISECONDS,
    );
    return () => window.clearTimeout(rotationTimer);
  }, [activeTestimonialIndex]);

  const activeTestimonial = COUPLE_TESTIMONIALS[activeTestimonialIndex];

  return (
    <section className="content-section content-section--tinted couple-testimonials">
      <SectionHeading eyebrowText="Kind words" headingText="From our couples" />
      <div className="couple-testimonials__stage">
        <AnimatePresence mode="wait">
          <motion.figure
            key={activeTestimonial.coupleNames}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.8, ease: SMOOTH_EASING_CURVE }}
          >
            <blockquote className="couple-testimonials__quote">“{activeTestimonial.testimonialQuote}”</blockquote>
            <figcaption className="eyebrow-label">
              {activeTestimonial.coupleNames} · {activeTestimonial.weddingLocation}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="couple-testimonials__dots">
        {COUPLE_TESTIMONIALS.map((coupleTestimonial, testimonialPosition) => (
          <button
            key={coupleTestimonial.coupleNames}
            type="button"
            aria-label={`Show testimonial from ${coupleTestimonial.coupleNames}`}
            className={`couple-testimonials__dot ${testimonialPosition === activeTestimonialIndex ? "couple-testimonials__dot--active" : ""}`}
            onClick={() => setActiveTestimonialIndex(testimonialPosition)}
          />
        ))}
      </div>
    </section>
  );
}
