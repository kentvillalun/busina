"use client";

/* eslint-disable @next/next/no-img-element -- the icon is a small SVG; next/image would only add work */

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "For operators", href: "#operators" },
];

const fade = "absolute inset-0 transition-opacity duration-300";
const ctaClass =
  "rounded-[11px] px-4 py-3 text-center text-sm font-bold transition duration-300 hover:translate-y-0.5 active:opacity-80";
const blueCta = "bg-linear-to-b from-primary-light to-primary-dark text-white";

// The bar never moves or changes size. Behind it sits a blur that fades out downwards, so the page blends into it instead of
// being cut by an edge. The text is white over the dark hero and dark over the light sections.
const LandingNav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 8);
      setOverHero(
        document.getElementById("hero").getBoundingClientRect().bottom > 40,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32"
      >
        <div
          className={`${fade} mask-[linear-gradient(#000_45%,transparent)] backdrop-blur-md ${scrolled ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`${fade} bg-linear-to-b from-[#05090e]/85 to-transparent ${scrolled && overHero ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`${fade} bg-linear-to-b from-white via-white/75 to-transparent ${overHero ? "opacity-0" : "opacity-100"}`}
        />
      </div>

      <nav
        aria-label="Main"
        className="relative mx-auto flex h-20 w-full max-w-330 items-center justify-between px-5 md:px-10"
      >
        <Link
          href="/get"
          className={`flex items-center gap-2 font-display text-[26px] leading-none tracking-[-0.02em] transition-colors duration-300 ${overHero ? "text-white" : "text-ink"}`}
        >
          <img src="/app-icon.svg" alt="" width={32} height={32} />
          busina
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[15px] font-medium transition-colors duration-300 ${overHero ? "text-accent hover:text-white" : "text-muted hover:text-ink"}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <Link
          href="/home"
          className={`${ctaClass} hidden md:block ${overHero ? "bg-white text-ink" : blueCta}`}
        >
          Open Busina
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className={`-mr-2 flex size-11 items-center justify-center rounded-full transition-colors duration-300 md:hidden ${overHero ? "text-white" : "text-ink"}`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 22 22"
            fill="none"
            aria-hidden="true"
          >
            <path
              d={open ? "M5 5l12 12M17 5L5 17" : "M3 6h16M3 11h16M3 16h16"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </nav>

      {open && (
        <div className="relative mx-4 flex flex-col gap-3.5 rounded-[14px] border-[0.8px] border-line bg-white p-5 shadow-[0_10px_28px_rgba(15,34,51,0.08)] md:hidden">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-[17px] font-medium text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/home" className={`${ctaClass} ${blueCta}`}>
            Open Busina
          </Link>
        </div>
      )}
    </header>
  );
};

export default LandingNav;
