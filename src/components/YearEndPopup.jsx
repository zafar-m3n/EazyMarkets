import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "@/components/ui/Icon";
import YearEndCountdown from "@/components/promotions/YearEndCountdown";
import GoldPartners from "@/components/promotions/GoldPartners";

// Year-end promotions popup for the Home page. Same behaviour as the anniversary popup it replaces:
// appears 2 seconds after the page loads, closes with the X, Escape or a click outside.

const offers = [
  { icon: "solar:wallet-money-bold-duotone", title: "Funded Accounts", amount: "Up to $100,000" },
  { icon: "solar:cup-star-bold-duotone", title: "4X Target Competition", amount: "Up to $150,000" },
];

const YearEndPopup = ({ onOpenChange }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Lets the page know when the popup is on screen (the promotions pill hides meanwhile).
  useEffect(() => {
    onOpenChange?.(isMounted);
  }, [isMounted, onOpenChange]);

  useEffect(() => {
    if (!isMounted) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isMounted]);

  const handleClose = () => {
    setIsVisible(false);

    setTimeout(() => {
      setIsMounted(false);
      document.body.style.overflow = "";
    }, 250);
  };

  const handleViewOffers = () => {
    document.body.style.overflow = "";
    window.scrollTo({ top: 0 });
  };

  if (!isMounted) return null;

  return (
    <div
      className={`fixed inset-0 z-999 flex items-center justify-center px-4 transition-all duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="year-end-popup-title"
    >
      <div className="absolute inset-0 bg-white/35 backdrop-blur-md" onClick={handleClose} />

      <div
        className={`relative w-full max-w-md overflow-hidden rounded-4xl border border-border bg-card p-6 shadow-[0_25px_80px_rgba(31,41,55,0.14)] transition-all duration-300 sm:p-8 ${
          isVisible ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-[0.96] opacity-0"
        }`}
      >
        <div className="pointer-events-none absolute -left-16 -top-16 h-44 w-44 rounded-full bg-accent-1/18 blur-3xl" />

        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white/85 text-text transition hover:scale-105 hover:bg-white"
        >
          <Icon icon="mdi:close" className="text-lg" />
        </button>

        <div className="relative">
          <h2 id="year-end-popup-title" className="pr-10 text-2xl font-bold leading-tight text-text sm:text-3xl">
            Year-End{" "}
            <span className="bg-linear-to-r from-accent-2 to-accent-1 bg-clip-text text-transparent">Promotions</span>
          </h2>

          <div className="mt-5 divide-y divide-border rounded-3xl border border-border bg-background">
            {offers.map((offer) => (
              <div key={offer.title} className="flex items-center gap-3 px-4 py-3">
                <Icon icon={offer.icon} className="shrink-0 text-2xl text-accent-2" />
                <span className="flex-1 text-sm font-semibold text-text">{offer.title}</span>
                <span className="text-sm font-semibold text-accent-2">{offer.amount}</span>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs font-medium text-text/60">Claim competition winnings in gold at</p>
          <GoldPartners size="sm" className="mt-2" />

          <p className="mt-4 text-xs font-medium text-text/60">Offers end in</p>
          <div className="mt-2">
            <YearEndCountdown compact />
          </div>

          <Link
            to="/promotions#year-end"
            onClick={handleViewOffers}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-accent-1 to-accent-2 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(79,143,47,0.28)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2"
          >
            View Year-End Offers
            <Icon icon="solar:arrow-right-linear" className="text-lg" />
          </Link>
          <p className="mt-3 text-center text-xs text-text/55">Terms apply. Trading involves risk.</p>
        </div>
      </div>
    </div>
  );
};

export default YearEndPopup;
