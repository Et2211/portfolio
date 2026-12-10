"use client";

import { motion, useScroll } from "motion/react";

export const ScrollProgressBar = () => {
  // Direct binding — no spring, so nothing oscillates after scroll stops
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 right-0 left-0 z-50 h-0.5 origin-left bg-accent-vivid"
      style={{ scaleX: scrollYProgress }}
    />
  );
};
