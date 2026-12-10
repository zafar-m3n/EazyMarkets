import React, { useRef, useState } from "react";
import { Icon } from "@iconify/react";

import AnimatedContent from "@/components/ui/AnimatedContent";
import AwardTrophy from "@/components/home/AwardTrophy";

// Each award: the title it was given, who gave it (awarder), and how it's engraved on the trophy.
// Trophy shape follows the awarder; accent/glow colour it.
const awards = [
  {
    id: "forex-expo-dubai-2023",
    year: "2023",
    title: "Emerging AI Trading Innovation",
    awarder: "Forex Expo Dubai",
    description: "Recognised for advancing intelligent market analysis.",
    shape: "slab",
    lines: ["EMERGING AI", "TRADING", "INNOVATION"],
    accent: "#e2b04a",
    glow: "#f6d98f",
  },
  {
    id: "fazzaco-business-awards-2024",
    year: "2024",
    title: "Best Automated Trading Experience",
    awarder: "Fazzaco Business Awards",
    description: "Awarded for usability, speed, and execution support.",
    shape: "spire",
    lines: ["BEST AUTOMATED", "TRADING", "EXPERIENCE"],
    accent: "#4f8ff7",
    glow: "#8cb8ff",
  },
  {
    id: "forex-expo-dubai-2026",
    year: "2026",
    title: "Most Innovative Broker",
    awarder: "Forex Expo Dubai",
    shape: "slab",
    lines: ["MOST INNOVATIVE", "BROKER"],
    accent: "#7ed957",
    glow: "#c2f7a6",
    featured: true,
  },
  {
    id: "wiki-finance-expo-2024",
    year: "2024",
    title: "Excellence in Fintech Intelligence",
    awarder: "Wiki Finance Expo",
    description: "Acknowledged for combining analytics with applied AI.",
    shape: "arch",
    lines: ["EXCELLENCE IN", "FINTECH", "INTELLIGENCE"],
    accent: "#a879f0",
    glow: "#cdb0ff",
  },
  {
    id: "forex-traders-summit-2025",
    year: "2025",
    title: "Trusted Platform for Smart Trading",
    awarder: "Forex Trader’s Summit",
    description: "Recognised for reliability, structure, and trader focus.",
    shape: "disc",
    lines: ["TRUSTED PLATFORM", "FOR SMART", "TRADING"],
    accent: "#2fc6c0",
    glow: "#86ece6",
  },
].map((award, index) => ({
  ...award,
  kicker: award.awarder,
  footer: award.year,
  alt: `${award.title}, ${award.awarder}, ${award.year}`,
  shimmerDelay: index * 1.1, // stagger the light so it travels along the line of trophies
}));

const featured = awards.find((award) => award.featured);
const others = awards.filter((award) => !award.featured);

// Desktop widths: the centrepiece is largest, its neighbours step down towards the edges.
const stageWidths = ["w-[17%]", "w-[19.5%]", "w-[25%]", "w-[19.5%]", "w-[17%]"];

// Static confetti across the stage (left %, top %, width, rotation, colour).
const confetti = [
  [6, 14, 10, 25, "#e2b04a"],
  [14, 62, 8, -40, "#9aa7b4"],
  [24, 8, 7, 60, "#4f8ff7"],
  [38, 30, 9, -15, "#9aa7b4"],
  [61, 12, 8, 35, "#7ed957"],
  [72, 48, 7, -55, "#9aa7b4"],
  [83, 10, 10, 10, "#a879f0"],
  [93, 56, 8, -30, "#2fc6c0"],
  [50, 4, 7, 70, "#9aa7b4"],
];

function AwardLabel({ award, large = false }) {
  return (
    <div className="mt-3 px-1 text-center">
      <div className="flex items-center justify-center gap-2">
        <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-white/75">
          {award.year}
        </span>
        {award.featured && (
          <span className="inline-flex rounded-full bg-accent-1/15 px-2.5 py-0.5 text-xs font-semibold text-accent-1">
            Latest
          </span>
        )}
      </div>
      <h3 className={`mt-2 font-semibold leading-snug ${large ? "text-lg md:text-xl" : "text-sm md:text-base"}`}>
        {award.title}
      </h3>
      <p className="mt-1 text-xs text-white/55 md:text-sm">{award.awarder}</p>
    </div>
  );
}

function TrophyButton({ award, onOpen, className = "" }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(award)}
      aria-label={`View ${award.alt} larger`}
      className={`group relative block w-full cursor-zoom-in rounded-2xl transition-transform duration-500 ease-out hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-1 ${className}`}
    >
      <AwardTrophy
        award={award}
        delay={award.shimmerDelay}
        className="block h-auto w-full transition-[filter] duration-500 group-hover:brightness-125"
      />
    </button>
  );
}

const AwardsShowcaseSection = () => {
  const dialogRef = useRef(null);
  const [selected, setSelected] = useState(null);

  const open = (award) => {
    setSelected(award);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  return (
    <>
      <section id="awards" data-navbar-theme="dark" className="relative overflow-hidden bg-[#05080a] text-white">
        {/* Stage lighting */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[30%] h-96 w-[70rem] max-w-[140%] -translate-x-1/2 rounded-full bg-accent-1/8 blur-[150px]" />
          {confetti.map(([left, top, width, rotate, color], i) => (
            <span
              key={i}
              className="absolute h-[3px] rounded-[1px] opacity-40"
              style={{ left: `${left}%`, top: `${top}%`, width, background: color, transform: `rotate(${rotate}deg)` }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 md:pt-20 lg:px-8">
          <AnimatedContent direction="vertical" distance={60} threshold={0.15} config={{ tension: 50, friction: 25 }}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm uppercase tracking-[0.24em] text-accent-1">Awards & Recognition</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Recognised across the industry</h2>
              <p className="mt-4 leading-7 text-white/65">
                Honoured at leading forex events and expos for the platform and service we deliver to traders.
              </p>
            </div>
          </AnimatedContent>

          {/* Desktop and tablet: one stage, the latest award in the centre */}
          <AnimatedContent direction="vertical" distance={80} threshold={0.1} config={{ tension: 50, friction: 25 }}>
            <div className="mt-20 hidden md:block">
              <div className="relative">
                {/* The floor the pedestals stand on */}
                <div className="pointer-events-none absolute inset-x-[2%] bottom-0 h-28 translate-y-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0.02)_45%,transparent_70%)]" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />

                <div className="relative flex items-end justify-center gap-[1.5%]">
                  {awards.map((award, i) => (
                    <div key={award.id} className={stageWidths[i]}>
                      <TrophyButton award={award} onOpen={open} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start justify-center gap-[1.5%]">
                {awards.map((award, i) => (
                  <div key={award.id} className={stageWidths[i]}>
                    <AwardLabel award={award} large={award.featured} />
                  </div>
                ))}
              </div>
            </div>
          </AnimatedContent>

          {/* Mobile: the centrepiece first, then the rest two by two */}
          <div className="mt-14 md:hidden">
            <AnimatedContent direction="vertical" distance={60} threshold={0.1} config={{ tension: 50, friction: 25 }}>
              <div className="mx-auto w-[78%]">
                <TrophyButton award={featured} onOpen={open} />
                <div className="mx-auto h-px w-full bg-linear-to-r from-transparent via-white/20 to-transparent" />
                <AwardLabel award={featured} large />
              </div>
            </AnimatedContent>

            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10">
              {others.map((award, i) => (
                <AnimatedContent
                  key={award.id}
                  direction="vertical"
                  distance={50}
                  delay={i * 80}
                  threshold={0.1}
                  config={{ tension: 50, friction: 25 }}
                >
                  <TrophyButton award={award} onOpen={open} />
                  <div className="h-px w-full bg-linear-to-r from-transparent via-white/15 to-transparent" />
                  <AwardLabel award={award} />
                </AnimatedContent>
              ))}
            </div>
          </div>
        </div>

        <dialog
          ref={dialogRef}
          onClick={(event) => event.target === dialogRef.current && close()}
          className="m-auto w-[min(92vw,30rem)] overflow-visible bg-transparent p-0 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
          aria-label={selected ? selected.alt : "Award"}
        >
          {selected && (
            <div className="relative">
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-accent-1"
              >
                <Icon icon="solar:close-circle-linear" className="text-2xl" />
              </button>
              <div
                className="overflow-hidden rounded-3xl border border-white/15 px-8 pb-6 pt-12 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
                style={{
                  background: `radial-gradient(circle at 50% 30%, ${selected.accent}33 0%, #0a121b 55%, #05080c 100%)`,
                }}
              >
                <AwardTrophy award={selected} className="block h-auto w-full" />
              </div>
              <div className="mt-4 text-center">
                <p className="text-lg font-semibold">{selected.title}</p>
                <p className="mt-1 text-sm text-white/65">
                  {selected.awarder} · {selected.year}
                </p>
                {selected.description && (
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/75">{selected.description}</p>
                )}
              </div>
            </div>
          )}
        </dialog>
      </section>

      {/* Blend from the dark band into the light page below (outside the dark section, so the navbar switches back here) */}
      <div className="pointer-events-none relative h-20 bg-linear-to-b from-[#05080a] to-background" />
    </>
  );
};

export default AwardsShowcaseSection;
