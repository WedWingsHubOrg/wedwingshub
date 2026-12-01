"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface AnimatedNumberCounterProperties {
  targetValue: number;
  valueSuffix: string;
  durationInSeconds?: number;
}

export function AnimatedNumberCounter({ targetValue, valueSuffix, durationInSeconds = 2.2 }: AnimatedNumberCounterProperties) {
  const counterElementReference = useRef<HTMLSpanElement>(null);
  const counterIsVisible = useInView(counterElementReference, { once: true });
  const [displayedValue, setDisplayedValue] = useState(0);

  useEffect(() => {
    if (!counterIsVisible) return;
    const runningAnimation = animate(0, targetValue, {
      duration: durationInSeconds,
      ease: "easeOut",
      onUpdate: (latestValue) => setDisplayedValue(Math.round(latestValue)),
    });
    return () => runningAnimation.stop();
  }, [counterIsVisible, targetValue, durationInSeconds]);

  return (
    <span ref={counterElementReference}>
      {displayedValue}
      {valueSuffix}
    </span>
  );
}
