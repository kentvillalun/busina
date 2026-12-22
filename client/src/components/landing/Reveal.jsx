"use client";

import { MotionConfig, motion } from "motion/react";

// Rises and fades in once, the first time it is on screen. `data-reveal` lets the page show it when JavaScript is off.
const Reveal = ({ children, className, delay = 0 }) => (
  <MotionConfig reducedMotion="user">
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  </MotionConfig>
);

export default Reveal;
