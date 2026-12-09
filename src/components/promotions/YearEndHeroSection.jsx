import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

import Button from "@/components/ui/Button";
import AnimatedContent from "@/components/ui/AnimatedContent";

// Campaign closes 31 December 2026, 23:59 GMT.
export const YEAR_END_DEADLINE = new Date("2026-12-31T23:59:00Z");

function getTimeLeft() {
  const diff = YEAR_END_DEADLINE.getTime() - Date.now();

  if (diff <= 0) {
    return null;
  }

  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return (
      <div className="inline-flex items-center gap-2 rounded-2xl border border-border/90 bg-white/62 px-5 py-4 text-sm font-medium text-text/75 backdrop-blur-md">
        <Icon icon="solar:calendar-mark-bold" className="text-lg text-accent-2" />
        The year-end campaign has ended.
      </div>
    );
  }

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-text/60">Year-end allocation closes 31 December, 23:59 GMT</p>
      <div className="mt-3 grid max-w-md grid-cols-4 gap-2 sm:gap-3" role="timer" aria-live="off">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-2xl border border-border/90 bg-white/62 px-2 py-3 text-center shadow-[0_8px_24px_rgba(31,41,55,0.05)] backdrop-blur-md"
          >
            <p className="text-2xl font-semibold tabular-nums text-text md:text-3xl">
              {String(unit.value).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-text/55 sm:text-[11px]">{unit.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const YearEndHeroSection = () => {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#f8fbf4_0%,#eef9e7_50%,#f8fbf4_100%)]" />

        <div className="absolute -left-20 top-16 h-64 w-64 rounded-full bg-accent-1/26 blur-[120px]" />
        <div className="absolute right-[10%] top-[10%] h-72 w-72 rounded-full bg-accent-2/24 blur-[140px]" />
        <div className="absolute -bottom-10 left-[40%] h-48 w-48 rounded-full bg-accent-1/20 blur-[120px]" />

        <div className="absolute left-[8%] top-[12%] h-32 w-32 rounded-full bg-accent-1/34 blur-[48px]" />
        <div className="absolute right-[16%] top-[18%] h-36 w-36 rounded-full bg-accent-2/28 blur-[54px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(126,217,87,0.20),transparent_20%),radial-gradient(circle_at_80%_24%,rgba(79,143,47,0.18),transparent_22%),radial-gradient(circle_at_48%_78%,rgba(126,217,87,0.14),transparent_20%)]" />
        <div className="absolute inset-0 opacity-35 bg-[linear-gradient(rgba(126,217,87,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(126,217,87,0.10)_1px,transparent_1px)] bg-size-[72px_72px]" />
        <div className="absolute inset-0 bg-white/18" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-18 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
        <div className="max-w-3xl">
          <AnimatedContent direction="vertical" distance={90} threshold={0.2} config={{ tension: 50, friction: 25 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-border/90 bg-white/62 px-4 py-2 text-xs text-text/70 backdrop-blur-md shadow-[0_8px_24px_rgba(31,41,55,0.05)]">
              <span>Home</span>
              <Icon icon="solar:alt-arrow-right-bold" className="text-text/35" />
              <span className="text-accent-2">Promotions</span>
            </div>
          </AnimatedContent>

          <AnimatedContent
            direction="vertical"
            distance={70}
            delay={100}
            threshold={0.15}
            config={{ tension: 50, friction: 25 }}
          >
            <p className="mt-6 text-sm uppercase tracking-[0.22em] text-text/65">Year-End Promotions</p>
          </AnimatedContent>

          <AnimatedContent
            direction="vertical"
            distance={70}
            delay={180}
            threshold={0.15}
            config={{ tension: 50, friction: 25 }}
          >
            <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight md:text-4xl lg:text-5xl">
              Trade Without Limits{" "}
              <span className="bg-linear-to-r from-accent-1 to-accent-2 bg-clip-text text-transparent">
                This Year-End
              </span>
            </h1>
          </AnimatedContent>

          <AnimatedContent
            direction="vertical"
            distance={70}
            delay={260}
            threshold={0.15}
            config={{ tension: 50, friction: 25 }}
          >
            <p className="mt-5 max-w-2xl text-sm leading-8 text-text/70 md:text-base">
              Don’t let low capital hold back your trading. Claim a funded account of up to $100,000, or join the 4X
              Target Competition with loan tiers of up to $150,000, and finish the year trading at full capacity.
            </p>
          </AnimatedContent>

          <AnimatedContent
            direction="vertical"
            distance={70}
            delay={340}
            threshold={0.15}
            config={{ tension: 50, friction: 25 }}
          >
            <div className="mt-8">
              <Countdown />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                variant="primary"
                icon="solar:wallet-money-bold"
                onClick={() => scrollToSection("funded-accounts")}
              >
                Funded Accounts
              </Button>
              <Button variant="secondary" icon="solar:cup-star-bold" onClick={() => scrollToSection("target-competition")}>
                4X Target Competition
              </Button>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};

export default YearEndHeroSection;
