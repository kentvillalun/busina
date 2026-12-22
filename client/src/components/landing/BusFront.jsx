import { useId } from "react";

// The front of bus 0015 with the live map as its windshield. One SVG, so it stays sharp at any width.
const BusFront = ({ className = "" }) => {
  const id = useId();
  const dark = `url(#${id}dark)`;

  return (
    <svg
      viewBox="0 0 432 963"
      role="img"
      aria-label="A bus to Vigan arriving in 3 to 5 minutes, with its live map on the windshield"
      className={`relative w-full overflow-visible ${className}`}
    >
      <linearGradient id={`${id}body`} x2="0" y2="1">
        <stop stopColor="#3a8fd6" />
        <stop offset="1" stopColor="#165a98" />
      </linearGradient>
      <linearGradient id={`${id}dark`} x2="0" y2="1">
        <stop stopColor="#1a5080" />
        <stop offset="1" stopColor="#0c2c49" />
      </linearGradient>

      <g fill={dark} stroke="#b5d1e9" strokeWidth="1.5">
        <rect x="-24" y="213" width="32" height="111" rx="13" />
        <rect x="424" y="213" width="32" height="111" rx="13" />
        <rect x="0.75" y="0.75" width="430.5" height="961.5" rx="65" fill={`url(#${id}body)`} />
      </g>
      <rect x="67" y="9" width="298" height="4.5" rx="2.25" fill="#fff" fillOpacity="0.5" />

      <rect x="22" y="27" width="388" height="184" rx="40" fill={dark} />
      <g fill="#fff" textAnchor="middle">
        <text x="216" y="113" fontSize="74" letterSpacing="-1.85" className="font-display">
          To Vigan
        </text>
        <text x="216" y="166" fontSize="20" fontWeight="700">
          Arriving in 3–5 min
        </text>
      </g>

      <image href="/landing/windshield-map.webp" x="22" y="228.5" width="388" height="403.5" />
      <image href="/landing/windshield-card.webp" x="22" y="649.5" width="388" height="103.5" />

      {[62.7, 369.3].map((x) => (
        <g key={x}>
          <circle cx={x} cy="799.6" r="28.5" fill="#fff" stroke="#103b60" strokeWidth="5.6" />
          <circle cx={x} cy="799.6" r="13.5" fill="#b5d1e9" />
        </g>
      ))}
      <rect x="126.5" y="771.7" width="179" height="56" rx="11" fill="#fff" />
      <text x="216" y="813" fontSize="37" textAnchor="middle" fill="#0f2233" className="font-display">
        0015
      </text>
      <rect y="851" width="432" height="16" fill={dark} />
    </svg>
  );
};

export default BusFront;
