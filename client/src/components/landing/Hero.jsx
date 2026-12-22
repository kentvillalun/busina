import Link from "next/link";
import BusFront from "@/components/landing/BusFront";
import Reveal from "@/components/landing/Reveal";
import SignalScene from "@/components/landing/SignalScene";

// Sample data: 12 free seats out of 40, the same number the bus card on the windshield shows.
const FREE_SEATS = [
  [3, 6, 8],
  [3, 5],
  [0, 2, 5],
  [0, 3, 6, 9],
];

const cardClass = "rounded-[22px] border border-accent/60 bg-[#0a1a2a]/97 p-4 text-accent lg:bg-[#0a1a2a]/90 lg:px-5";

const Laurel = ({ className = "" }) => (
  <svg viewBox="0 -1 45 80" aria-hidden="true" className={`h-20 w-auto fill-white ${className}`}>
    <path d="M44 74C20 64 10 40 20 10" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M36 69C33.6 75 26.9 77 20.7 73.7 24 67.4 30.7 65.4 36 69ZM36 69C29.8 67.3 27.1 60.8 29.7 54.3 36.3 56.9 39 63.4 36 69ZM26 60C22 65 15 65 10 60 15 55 22 55 26 60ZM26 60C20.6 56.5 19.9 49.6 24.3 44.1 29.8 48.5 30.6 55.5 26 60ZM19 49C13.7 52.5 7 50.4 3.8 44.1 10.1 40.8 16.7 43 19 49ZM19 49C14.9 44 16.4 37.2 22.3 33.3 26.2 39.3 24.7 46.1 19 49ZM15.5 37C9.4 38.9 3.6 35 2.2 28.1 9.2 26.7 15 30.6 15.5 37ZM15.5 37C13 31.1 16.2 24.9 23 22.9 25.1 29.6 21.8 35.8 15.5 37ZM15.5 25C9.1 25.1 4.6 19.8 5.2 12.7 12.3 13.4 16.8 18.7 15.5 25ZM15.5 25C14.7 18.6 19.5 13.6 26.6 13.5 26.7 20.6 21.9 25.6 15.5 25ZM19 14C12.9 12.2 10.2 5.7 13 -.8 19.5 1.9 22.1 8.4 19 14ZM19 14C20.2 7.7 26.4 4.4 33.1 6.5 31.1 13.3 24.9 16.5 19 14Z" />
  </svg>
);

const Hero = () => (
  <section id="hero" className="relative overflow-hidden bg-[#05090e] lg:h-[clamp(800px,100svh,900px)]">
    <div className="relative mx-auto h-full w-full max-w-330 px-5 md:px-10">
      <div className="relative z-10 flex flex-col pt-23 lg:h-full lg:w-[46%] lg:pt-[clamp(150px,21.8svh,196px)]">
        <Reveal>
          <h1 className="font-display whitespace-nowrap text-[clamp(44px,14.2vw,92px)] leading-[0.98] tracking-[-0.02em] text-white lg:text-[clamp(72px,7.2vw,104px)]">
            Know where
            <br />
            <span className="text-accent">your bus is</span>
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 max-w-120 text-pretty text-[17px] font-medium leading-6.5 text-accent md:text-xl md:leading-7.5 lg:mt-6">
            See the bus on the map, how many seats are free, and when to leave for your spot. Made for provincial highways.
          </p>
        </Reveal>
        <Reveal delay={0.24} className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-7">
          <Link href="/home" className="flex h-14 items-center justify-center rounded-[14px] bg-linear-to-b from-[#3a8ad4] to-primary font-bold text-white transition hover:translate-y-0.5 active:scale-98 sm:w-47.5">
            Open Busina
          </Link>
          <a href="/busina.apk" download="Busina.apk" className="flex h-14 items-center justify-center rounded-[14px] border border-accent font-bold text-white transition hover:translate-y-0.5 hover:bg-white/10 active:scale-98 sm:w-52.5">
            Get the Android app
          </a>
        </Reveal>
        <Reveal delay={0.32}>
          <p className="mt-3 text-center text-sm font-medium text-accent sm:text-left md:text-[15px]">No account needed to look at buses.</p>
        </Reveal>
        <Reveal delay={0.45} className="mt-7 flex items-center justify-center gap-2.5 sm:justify-start lg:absolute lg:bottom-[clamp(60px,9.8svh,88px)] lg:mt-0">
          <Laurel />
          <div className="text-center">
            <p className="font-display text-[26px] leading-none text-white md:text-[28px]">Champion</p>
            <p className="mt-1.5 text-sm font-medium leading-5 text-accent md:text-[15px]">
              15th IT Skills Olympics
              <br />
              IoT application development
            </p>
          </div>
          <Laurel className="-scale-x-100" />
        </Reveal>
      </div>

      <div className="relative mx-auto mt-8 h-125 max-w-100 lg:absolute lg:right-20 lg:top-26 lg:mt-0 lg:aspect-432/963 lg:h-auto lg:w-[clamp(320px,30vw,432px)] lg:max-w-none">
        <div className="absolute left-1/2 top-0 w-59 -translate-x-1/2 lg:w-full">
          <SignalScene className="top-[25.7%] lg:top-[18.7%]" />
          <Reveal delay={0.1}>
            <BusFront className="drop-shadow-[-12px_18px_36px_rgba(3,8,15,0.5)]" />
          </Reveal>
        </div>

        <div className="absolute inset-x-0 bottom-6 z-20 grid grid-cols-2 gap-2.5 lg:contents">
        <Reveal delay={0.7} className="z-20 lg:absolute lg:left-[-37.5%] lg:top-[45%] lg:w-46.5">
          <div className={`${cardClass} h-full lg:h-44`}>
            <p className="text-[15px] font-medium leading-5">Seats free</p>
            <p className="mt-1 flex items-baseline gap-1.5 text-[15px] font-medium">
              <span className="font-display text-[38px] leading-none text-white lg:text-[44px]">12</span> of 40
            </p>
            <div aria-hidden="true" className="mt-3 flex flex-col gap-1">
              {FREE_SEATS.map((free, row) => (
                <div key={row} className={`flex gap-1 ${row === 2 ? "mt-1" : ""}`}>
                  {Array.from({ length: 10 }, (_, seat) => (
                    <span key={seat} className={`aspect-square flex-1 rounded-[3px] ${free.includes(seat) ? "bg-[#6db0e6]" : "bg-accent/20"}`} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.82} className="z-20 lg:absolute lg:left-[78%] xl:left-[91%] lg:top-[51.5%] lg:w-34">
          <div className={`${cardClass} flex h-full flex-col lg:hidden`}>
            <p className="text-[15px] font-medium leading-5">Arriving in</p>
            <p className="mt-1 flex items-baseline gap-1.5 text-[15px] font-medium">
              <span className="font-display text-[38px] leading-none text-white">3–5</span> min
            </p>
            <p className="mt-auto text-sm font-medium">Updated 3s ago</p>
          </div>
          <div className={`${cardClass} hidden lg:block`}>
            <p className="text-sm font-medium">Last update</p>
            <p className="mt-0.5 flex items-baseline gap-1.5 text-[15px] font-medium">
              <span className="font-display text-4xl leading-none text-white">3s</span> ago
            </p>
          </div>
        </Reveal>
        </div>
      </div>
    </div>
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-17.5 bg-linear-to-t from-[#050a11] to-transparent" />
  </section>
);

export default Hero;
