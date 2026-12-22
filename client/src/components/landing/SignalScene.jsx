"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useId, useRef } from "react";

const EASE = [0.22, 1, 0.36, 1];
const RINGS = [430, 530, 640, 760];
const D = Math.SQRT1_2;
const lineClass = "absolute inset-0 size-full overflow-visible";

// The light behind the bus and the signal lines around it. The box is as wide as the bus and the lines spill out of it, so
// the scene keeps its proportions at every bus size. Each line is its own <svg>: the browser can then fade or turn it as a
// layer instead of repainting the whole scene on every frame.
const SignalScene = ({ className = "" }) => {
  const id = useId();
  const ref = useRef(null);
  const inView = useInView(ref);
  const seen = useInView(ref, { once: true }); // a line that was drawn once stays drawn
  const reduced = useReducedMotion();
  const live = inView && !reduced;

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-x-0 aspect-square ${className}`}>
      <div className="absolute left-[-156%] top-[-198%] size-[454%] rounded-full bg-[radial-gradient(closest-side,#134a78,rgb(16_59_96/0.9)_30%,rgb(11_39_66/0.7)_60%,rgb(7_19_31/0))]" />

      {RINGS.map((r, i) => (
        <motion.svg
          key={r}
          viewBox="-216 -216 432 432"
          className={`${lineClass} ${i > 0 ? "hidden md:block" : ""}`}
          animate={{ opacity: live ? [1, 0.3, 1] : 1 }}
          transition={live ? { duration: 3.6, delay: 2 + i * 0.45, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
        >
          <linearGradient id={`${id}r${r}`} gradientUnits="userSpaceOnUse" x1={-r * D} y1={r * D} x2={r * D} y2={-r * D}>
            <stop offset="0.5" stopColor="#6db0e6" stopOpacity="0" />
            <stop offset="0.68" stopColor="#6db0e6" stopOpacity="0.22" />
            <stop offset="1" stopColor="#b5d1e9" stopOpacity="0.7" />
          </linearGradient>
          <motion.path
            data-draw
            d={`M${-r * D} ${-r * D}A${r} ${r} 0 0 1 ${r * D} ${r * D}`}
            fill="none"
            stroke={`url(#${id}r${r})`}
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={seen ? { pathLength: 1 } : undefined}
            transition={{ duration: reduced ? 0 : 1.6, delay: reduced ? 0 : 0.35 + i * 0.15, ease: EASE }}
          />
        </motion.svg>
      ))}

      <motion.svg
        viewBox="-216 -216 432 432"
        className={lineClass}
        animate={{ rotate: live ? [0, 9, 0, -9, 0] : 0 }}
        transition={live ? { duration: 14, delay: 2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
      >
        <linearGradient id={`${id}arc`} gradientUnits="userSpaceOnUse" x1="-237.6" y1="237.6" x2="237.6" y2="-237.6">
          <stop offset="0.1" stopColor="#1f73bd" stopOpacity="0" />
          <stop offset="0.4" stopColor="#1f73bd" stopOpacity="0.3" />
          <stop offset="0.7" stopColor="#2f86d2" stopOpacity="0.8" />
          <stop offset="1" stopColor="#6db0e6" stopOpacity="0.9" />
        </linearGradient>
        <motion.path
          data-draw
          d="M-304.9 -9A305 305 0 1 1 218.7 212.6"
          fill="none"
          stroke={`url(#${id}arc)`}
          strokeWidth="62"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={seen ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: reduced ? 0 : 1.8, delay: reduced ? 0 : 0.15, ease: EASE, opacity: { duration: 0.3 } }}
        />
      </motion.svg>
    </div>
  );
};

export default SignalScene;
