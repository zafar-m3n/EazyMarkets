import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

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

// `compact` drops the caption and tightens the boxes, for small spaces like the Home popup.
const YearEndCountdown = ({ compact = false }) => {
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
      {!compact && (
        <p className="text-xs uppercase tracking-[0.2em] text-text/60">Year-end allocation closes 31 December, 23:59 GMT</p>
      )}
      <div className={`${compact ? "" : "mt-3 "}grid max-w-md grid-cols-4 gap-2 sm:gap-3`} role="timer" aria-live="off">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-2xl border border-border/90 bg-white/62 px-2 py-3 text-center shadow-[0_8px_24px_rgba(31,41,55,0.05)] backdrop-blur-md"
          >
            <p className="text-2xl font-semibold tabular-nums text-text md:text-3xl">
              {String(unit.value).padStart(2, "0")}
            </p>
            <p
              className={`mt-1 text-[10px] uppercase text-text/55 ${compact ? "tracking-[0.08em]" : "tracking-[0.18em] sm:text-[11px]"}`}
            >
              {unit.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YearEndCountdown;
