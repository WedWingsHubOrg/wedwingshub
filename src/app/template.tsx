"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Re-mounts on every navigation, giving each page a soft fade-in.
export default function PageTransitionTemplate({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
