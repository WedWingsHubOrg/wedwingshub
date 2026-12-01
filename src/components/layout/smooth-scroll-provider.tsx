"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

function userPrefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Buttery inertia scrolling across the whole site (skipped for reduced-motion users).
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const currentPathname = usePathname();

  useEffect(() => {
    if (userPrefersReducedMotion()) return;
    const smoothScrollInstance = new Lenis({ duration: 1.2, smoothWheel: true });
    let animationFrameIdentifier = 0;
    const advanceSmoothScrollFrame = (timeInMilliseconds: number) => {
      smoothScrollInstance.raf(timeInMilliseconds);
      animationFrameIdentifier = requestAnimationFrame(advanceSmoothScrollFrame);
    };
    animationFrameIdentifier = requestAnimationFrame(advanceSmoothScrollFrame);
    return () => {
      cancelAnimationFrame(animationFrameIdentifier);
      smoothScrollInstance.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPathname]);

  return <>{children}</>;
}
