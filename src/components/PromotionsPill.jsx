import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "@/components/ui/Icon";
import { YEAR_END_DEADLINE } from "@/components/promotions/YearEndCountdown";

// A small fixed pill in the bottom-right corner of the Home page that links to the year-end offers.
// It appears once the visitor scrolls past the hero, hides while a popup is open, and can be
// dismissed for the rest of the browser session.

const DISMISS_KEY = "eazymarkets:promotions-pill-dismissed";

function daysLeftLabel() {
  const ms = YEAR_END_DEADLINE.getTime() - Date.now();
  if (ms <= 0) return null;
  const days = Math.ceil(ms / 86400000);
  if (days <= 1) return "Ends today";
  return `${days} days left`;
}

const PromotionsPill = ({ hidden = false }) => {
  const [pastHero, setPastHero] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [label, setLabel] = useState(daysLeftLabel);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Keep the countdown label fresh if the page stays open across midnight.
    const timer = setInterval(() => setLabel(daysLeftLabel()), 60000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearInterval(timer);
    };
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Storage unavailable (private mode): just hide it for this page view.
    }
  };

  if (dismissed) return null;

  const show = pastHero && !hidden;

  return (
    <div
      className={`fixed bottom-5 right-5 z-70 flex items-center transition-all duration-300 ease-out md:bottom-8 md:right-8 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      aria-hidden={!show}
    >
      <Link
        to="/promotions#year-end"
        onClick={() => window.scrollTo({ top: 0 })}
        tabIndex={show ? 0 : -1}
        className="group flex items-center gap-3 rounded-full border border-white/15 bg-[#0a0f14]/92 py-2 pl-2 pr-5 text-white shadow-[0_14px_40px_rgba(0,0,0,0.35),0_0_28px_rgba(126,217,87,0.25)] backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(0,0,0,0.4),0_0_34px_rgba(126,217,87,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-1"
      >
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-accent-1 to-accent-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-accent-1/40 [animation-duration:2.4s] motion-reduce:animate-none" />
          <Icon icon="solar:gift-bold" className="relative text-xl" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold">Year-End Offers</span>
          <span className="block text-xs text-white/65">{label ?? "View promotions"}</span>
        </span>
        <Icon icon="solar:arrow-right-linear" className="text-lg text-accent-1 transition group-hover:translate-x-0.5" />
      </Link>

      <button
        type="button"
        onClick={dismiss}
        tabIndex={show ? 0 : -1}
        aria-label="Hide year-end offers"
        className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-[#0a0f14] text-white/75 shadow-md transition hover:text-white focus-visible:outline-2 focus-visible:outline-accent-1"
      >
        <Icon icon="mdi:close" className="text-sm" />
      </button>
    </div>
  );
};

export default PromotionsPill;
