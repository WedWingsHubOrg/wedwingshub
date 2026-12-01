"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealOnScrollProperties {
  children: ReactNode;
  delayInSeconds?: number;
  verticalOffsetInPixels?: number;
  className?: string;
}

export const SMOOTH_EASING_CURVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function RevealOnScroll({
  children,
  delayInSeconds = 0,
  verticalOffsetInPixels = 40,
  className,
}: RevealOnScrollProperties) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: verticalOffsetInPixels }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, delay: delayInSeconds, ease: SMOOTH_EASING_CURVE }}
    >
      {children}
    </motion.div>
  );
}
