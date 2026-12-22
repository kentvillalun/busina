/* eslint-disable @next/next/no-img-element -- the icon is a small SVG; next/image would only add work */

import Image from "next/image";
import Link from "next/link";
import BusFront from "@/components/landing/BusFront";
import Hero from "@/components/landing/Hero";
import LandingNav from "@/components/landing/LandingNav";
import PrototypeFigure from "@/components/landing/PrototypeFigure";
import Reveal from "@/components/landing/Reveal";
import SignalScene from "@/components/landing/SignalScene";

export const metadata = {
  metadataBase: new URL("https://gobusina.vercel.app"),
  title: "Busina: know where your bus is",
  description: "See where your bus is, how many seats are free, and when to leave. Open it in your browser or install the Android app.",
};

// The root layout blocks zoom for the app screens. This is a page people read, so it gives zoom back.
export const viewport = { userScalable: true, themeColor: "#05090e" };

const STEPS = [
  { title: "It reads the bus", text: "GPS, seat sensors and a door counter, every few seconds." },
  { title: "It sends over 4G", text: "Our server checks each reading and works out the arrival time." },
  { title: "You see it live", text: "If a bus goes quiet for 30 seconds, the app tells you." },
];

const CONTACT_EMAIL = "khentvillalun@gmail.com"; // the same address as the Terms and Privacy pages

const container = "mx-auto w-full max-w-330 px-5 md:px-10";
const h2 = "text-balance font-display text-[44px] leading-[1.02] tracking-[-0.02em] md:text-[56px] lg:text-[64px]";
const h3 = "text-balance font-display text-[40px] leading-[1.02] tracking-[-0.02em] lg:text-[46px]";
const card = "relative flex h-full flex-col overflow-hidden rounded-[28px]";
const cardText = "relative z-10 px-6 pt-7 lg:px-9 lg:pt-8.5";
const blueCard = "bg-linear-to-b from-[#1b67ab] via-[#14548f] to-[#0c3c6a] text-white";
const lightCard = "bg-linear-to-b from-[#f4f8fc] to-[#dfeaf5] text-ink";

const Art = ({ name, alt, width, height, className }) => (
  <Image src={`/landing/${name}.webp`} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 730px, 150vw" className={`h-auto ${className}`} />
);

// Figma "Landing page draft": Desktop 1440 / dark hero and Phone 390 / dark hero.
export default function GetPage() {
  return (
    <div className="flex-1 bg-white">
      {/* The animations start hidden, so without JavaScript everything has to be shown here. */}
      <noscript>
        <style>{"[data-reveal]{opacity:1!important;transform:none!important}[data-draw]{opacity:1!important;stroke-dasharray:none!important}"}</style>
      </noscript>
      <LandingNav />

      <main>
        <Hero />

        <section id="features" className="scroll-mt-10 py-16 lg:py-27.5">
          <div className={container}>
            <Reveal>
              <h2 className={h2}>
                Everything you need <span className="text-primary lg:block">before the bus arrives</span>
              </h2>
            </Reveal>
            <div className="mt-7 grid gap-4 lg:mt-12.5 lg:grid-cols-[508fr_176fr_508fr] lg:gap-6">
              <Reveal className="lg:h-155">
                <article className={`${card} ${blueCard}`}>
                  <div className={cardText}>
                    <h3 className={h3}>
                      Find a <span className="text-accent">free seat</span>
                    </h3>
                    <p className="mt-3 text-balance text-base font-medium lg:text-lg">Sensors on the bus show what is free</p>
                  </div>
                  <Art name="feature-seats" alt="Seat map of a bus with 12 of 40 seats free" width={936} height={960} className="mx-auto mt-7 w-[92%] lg:mt-auto" />
                </article>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-2 lg:h-155">
                <article className={`${card} ${lightCard}`}>
                  <div className={cardText}>
                    <h3 className={h3}>
                      Compare <span className="block text-primary">every bus</span>
                    </h3>
                    <p className="mt-3 text-balance text-base font-medium text-muted lg:max-w-62 lg:text-lg">Arrival times and free seats, side by side</p>
                  </div>
                  <Art name="feature-compare" alt="The list of coming buses: bus 0015 arrives in 3 to 5 minutes with 12 of 40 seats free" width={936} height={1180} className="ml-auto mt-3 w-full max-w-117 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[66.1%]" />
                </article>
              </Reveal>

              <Reveal className="lg:order-1 lg:h-155">
                <article className={`${card} bg-linear-to-b from-[#1f5b91] via-navy to-[#0a2540] text-white`}>
                  <div className={cardText}>
                    <h3 className={h3}>
                      Leave at the <span className="text-accent">right time</span>
                    </h3>
                    <p className="mt-3 text-balance text-base font-medium lg:text-lg">Get an alert 5, 10 or 15 minutes before</p>
                  </div>
                  <Art name="feature-leave" alt="A clock with the bus 10 minutes away from your spot, and an alert set for 10 minutes" width={1016} height={910} className="mt-4 w-full lg:mt-auto" />
                </article>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-2 lg:h-155">
                <article className={`${card} bg-linear-to-b from-[#f4f8fc] to-stage text-ink`}>
                  <div className="@container relative mx-auto mt-6 w-full max-w-137 lg:mt-auto lg:w-[77.4%]">
                    <Art name="feature-signal" alt="A bus with no signal: the app shows Signal lost, no live arrival time and unknown seats" width={1096} height={1192} className="w-full" />
                    <div className="absolute inset-x-0 top-[7%] flex h-[33.4%] flex-col items-center justify-center text-center">
                      <h3 className="font-display text-[11.1cqw] leading-[0.96] tracking-tight">
                        Honest when <span className="block text-primary">signal drops</span>
                      </h3>
                      <p className="mt-[2cqw] text-[max(13px,3.8cqw)] font-medium text-muted">
                        Old data is <strong>never shown as live</strong>
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-10 bg-stage py-16 lg:py-27.5">
          <div className={container}>
            <Reveal>
              <h2 className={h2}>
                A small device on the bus <span className="text-primary lg:block">keeps it honest</span>
              </h2>
            </Reveal>
            <div className="mt-7 grid gap-8.5 lg:mt-15 lg:grid-cols-[620fr_550fr] lg:items-center lg:gap-17.5">
              <Reveal>
                <PrototypeFigure />
              </Reveal>
              <ol className="flex flex-col gap-8 lg:gap-14">
                {STEPS.map((step, i) => (
                  <li key={step.title}>
                    <Reveal delay={i * 0.1} className="flex gap-4 lg:gap-8">
                      <span aria-hidden="true" className="w-9 shrink-0 font-display text-[44px] leading-none text-primary lg:w-12 lg:text-[64px]">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl leading-none lg:text-[32px]">{step.title}</h3>
                        <p className="mt-2 max-w-98 text-pretty text-base font-medium text-muted lg:mt-3 lg:text-lg">{step.text}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="operators" className="scroll-mt-10 py-16 lg:pb-20 lg:pt-27.5">
          <div className={container}>
            <Reveal>
              <h2 className={h2}>
                Made for the people <span className="text-primary lg:block">running the bus too</span>
              </h2>
            </Reveal>
            <div className="mt-7 grid gap-4 lg:mt-12.5 lg:grid-cols-[460fr_756fr] lg:gap-6">
              <Reveal className="lg:h-145">
                <article className={`${card} ${blueCard}`}>
                  <div className={cardText}>
                    <h3 className={h3}>Drivers</h3>
                    <p className="mt-3 text-balance text-base font-medium lg:text-lg">See who is waiting ahead</p>
                  </div>
                  <Art name="card-drivers" alt="The driver's map with three groups of people waiting ahead" width={840} height={890} className="mx-auto mt-6 w-[91.3%] lg:mt-auto" />
                </article>
              </Reveal>
              <Reveal delay={0.1} className="lg:h-145">
                <article className={`${card} ${lightCard}`}>
                  <div className={cardText}>
                    <h3 className={h3}>Operators</h3>
                    <p className="mt-3 text-balance text-base font-medium text-muted lg:text-lg">Your whole fleet on one screen</p>
                  </div>
                  <Art name="card-operators" alt="The fleet overview on a laptop, with every bus on one map" width={1462} height={870} className="ml-4 mt-6 w-[150%] max-w-none sm:ml-auto sm:w-[96.7%] lg:mt-auto" />
                </article>
              </Reveal>
            </div>
            <Reveal className="mt-4 lg:mt-6">
              <div className="flex flex-col gap-7 rounded-[28px] bg-stage px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-9 lg:py-10">
                <div>
                  <h3 className={h3}>
                    Run a bus company? <span className="block text-primary">Partner with us</span>
                  </h3>
                  <p className="mt-3 max-w-125 text-pretty text-base font-medium text-muted lg:text-lg">
                    Tell us your route and how many buses you run. We will reply by email.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 lg:w-75">
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Partner with Busina")}`}
                    className="flex h-14 items-center justify-center rounded-[14px] bg-linear-to-b from-[#3a8ad4] to-primary px-7 font-bold text-white transition hover:translate-y-0.5 active:scale-98"
                  >
                    Partner with us
                  </a>
                  {/* <p className="text-center text-sm font-medium text-muted">{CONTACT_EMAIL}</p> */}
                  <p className="text-center text-sm font-medium text-muted">
                    Already a partner?{" "}
                    <Link href="/operator/login" className="font-bold text-primary underline underline-offset-4">
                      Operator sign in
                    </Link>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="download" className="scroll-mt-20 pb-16 lg:pb-20">
          <div className={container}>
            <Reveal>
              <div className="relative overflow-hidden rounded-4xl bg-[#05090e] px-6 pt-9 text-white lg:h-110 lg:px-16 lg:pt-21">
                <div className="relative z-10 lg:w-1/2">
                  <h2 className="font-display text-[clamp(34px,10.3vw,42px)] leading-[1.02] tracking-[-0.02em] md:text-[56px] lg:whitespace-nowrap lg:text-[clamp(48px,4.45vw,64px)]">
                    Catch your bus,
                    <span className="block text-accent">not the guesswork</span>
                  </h2>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-8.5">
                    <Link href="/home" className="flex h-14 items-center justify-center rounded-[14px] bg-linear-to-b from-[#3a8ad4] to-primary font-bold transition hover:translate-y-0.5 active:scale-98 sm:w-47.5">
                      Open Busina
                    </Link>
                    <a href="/busina.apk" download="Busina.apk" className="flex h-14 items-center justify-center rounded-[14px] border border-accent font-bold transition hover:translate-y-0.5 hover:bg-white/10 active:scale-98 sm:w-52.5">
                      Get the Android app
                    </a>
                  </div>
                  <p className="mt-5 max-w-125 text-sm font-medium leading-5.5 text-accent md:text-base md:leading-6">
                    Android: open the file, allow the install, tap Install.
                    <br />
                    iPhone: open in Safari, tap Share, then Add to Home Screen.
                  </p>
                </div>
                <div className="relative mx-auto mt-10 h-55 w-52.5 lg:absolute lg:left-[64.5%] lg:top-17.5 lg:mt-0 lg:h-auto lg:w-[29.5%]">
                  <SignalScene className="top-20 lg:top-[5.8%] lg:scale-85" />
                  <BusFront />
                </div>
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-[#050a11] to-transparent" />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className={`${container} flex flex-col items-center gap-5 pb-8 lg:grid lg:grid-cols-3 lg:gap-0 lg:pb-9`}>
        <span className="flex items-center gap-2 font-display text-[26px] leading-none tracking-[-0.02em]">
          <img src="/app-icon.svg" alt="" width={28} height={28} />
          busina
        </span>
        <p className="order-last text-sm font-medium text-muted lg:order-0 lg:text-center">© Busina 2026</p>
        <nav aria-label="Legal" className="flex gap-6 text-[15px] font-medium text-muted lg:justify-end">
          <Link href="/settings/terms" className="text-muted hover:text-primary transition-colors duration-200 ease-out">Terms</Link>
          <Link href="/settings/privacy" className="text-muted hover:text-primary transition-colors duration-200 ease-out">Privacy</Link>
          <Link href="/operator/login" className="text-muted hover:text-primary transition-colors duration-200 ease-out">Operator sign in</Link>
        </nav>
      </footer>
    </div>
  );
}
