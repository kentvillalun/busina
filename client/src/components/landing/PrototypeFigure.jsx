"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";

const EASE = [0.22, 1, 0.36, 1];

// Positions are on the 620x450 frame of the Figma design. `from` is the middle of the label, `to` the part it names.
const PARTS = [
  { label: "GPS", from: [152, 61], to: [306, 110] },
  { label: "Main board", from: [463, 28], to: [347, 125], wide: true },
  { label: "4G", from: [553, 106], to: [390, 157] },
  { label: "Seat sensors", from: [530, 295], to: [376, 214] },
  { label: "Door sensors", from: [90, 241], to: [186, 301] },
];

const PrototypeFigure = () => {
  const reduced = useReducedMotion();
  const step = (i, extra = 0) => (reduced ? { duration: 0 } : { duration: 0.6, delay: 0.3 + i * 0.12 + extra, ease: EASE });

  return (
    <motion.figure
      className="relative aspect-620/450 overflow-hidden rounded-[28px]"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
    >
      <Image
        src="/landing/prototype.webp"
        alt="3D model of the prototype bus: a GPS, a main board and a 4G module on the roof, sensors under the seats and two sensors at the door"
        fill
        sizes="(min-width: 1024px) 620px, 100vw"
        className="object-cover"
      />
      <svg viewBox="0 0 620 450" aria-hidden="true" className="absolute inset-0 size-full">
        {PARTS.map(({ label, from, to, wide }, i) => (
          <g key={label} className={wide ? "hidden sm:block" : ""}>
            <motion.path
              data-draw
              d={`M${from}L${to}`}
              stroke="#6db0e6"
              strokeWidth="2"
              variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
              transition={step(i)}
            />
            <motion.circle
              data-reveal
              cx={to[0]}
              cy={to[1]}
              r="5"
              fill="#1f73bd"
              stroke="#fff"
              strokeWidth="2"
              variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
              transition={step(i, 0.35)}
            />
          </g>
        ))}
      </svg>
      {PARTS.map(({ label, from, wide }, i) => (
        <span
          key={label}
          className={`absolute -translate-x-1/2 -translate-y-1/2 ${wide ? "hidden sm:block" : ""}`}
          style={{ left: `${from[0] / 6.2}%`, top: `${from[1] / 4.5}%` }}
        >
          <motion.span
            data-reveal
            className="block whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-bold text-ink sm:px-3.5 sm:py-1.5 sm:text-[15px]"
            variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
            transition={step(i)}
          >
            {label}
          </motion.span>
        </span>
      ))}
      <figcaption className="absolute bottom-3 right-4 text-xs font-medium text-[#d6e6f5] sm:text-sm">3D model based on our prototype</figcaption>
    </motion.figure>
  );
};

export default PrototypeFigure;
