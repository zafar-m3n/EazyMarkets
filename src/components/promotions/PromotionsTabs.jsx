import React, { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";

import Button from "@/components/ui/Button";
import AnimatedContent from "@/components/ui/AnimatedContent";
import YearEndCountdown from "@/components/promotions/YearEndCountdown";

// Year-end campaign
import FundedAccountsSection from "@/components/promotions/FundedAccountsSection";
import TargetCompetitionSection from "@/components/promotions/TargetCompetitionSection";

// Ongoing promotions
import PromotionsGridSection from "@/components/promotions/PromotionsGridSection";
import PromotionsLoanInfoSection from "@/components/promotions/PromotionsLoanInfoSection";

const tabs = [
  {
    id: "year-end",
    label: "Year-End Offers",
    caption: "Funded accounts & 4X Target Competition",
    icon: "solar:stopwatch-bold",
    badge: "Ends 31 Dec",
  },
  {
    id: "ongoing",
    label: "Ongoing Promotions",
    caption: "Bonuses, cards & the Loan Program",
    icon: "solar:gift-bold",
  },
];

// Links such as /promotions#ongoing or /promotions#funded-accounts open the matching tab.
const hashTargets = {
  "year-end": "year-end",
  "funded-accounts": "year-end",
  "target-competition": "year-end",
  ongoing: "ongoing",
};

function tabFromHash() {
  return hashTargets[window.location.hash.slice(1)] || "year-end";
}

function scrollToSection(id, behavior = "smooth") {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior, block: "start" });
}

function YearEndIntro() {
  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 sm:px-6 md:pt-16 lg:px-8">
      <AnimatedContent direction="vertical" distance={60} threshold={0.1} config={{ tension: 50, friction: 25 }}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.22em] text-accent-2">Year-End Promotions</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight md:text-4xl">
              Trade Without Limits{" "}
              <span className="bg-linear-to-r from-accent-1 to-accent-2 bg-clip-text text-transparent">
                This Year-End
              </span>
            </h2>
            <p className="mt-4 text-sm leading-8 text-text/70 md:text-base">
              Don’t let low capital hold back your trading. Claim a funded account of up to $100,000, or join the 4X
              Target Competition with loan tiers of up to $150,000, and finish the year trading at full capacity.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
          </div>

          <div className="shrink-0">
            <YearEndCountdown />
          </div>
        </div>
      </AnimatedContent>
    </div>
  );
}

const PromotionsTabs = () => {
  const [active, setActive] = useState(tabFromHash);
  const tabRefs = useRef({});

  // Follow the hash if it changes while the page is open (for example a link in the navbar).
  useEffect(() => {
    const onHashChange = () => setActive(tabFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // A deep link to a specific year-end section scrolls to it once the tab has rendered.
  useEffect(() => {
    const target = window.location.hash.slice(1);
    if (target !== "funded-accounts" && target !== "target-competition") return undefined;

    // Wait for the page (images, lazy sections) to settle so the jump lands in the right place.
    let timer = 0;
    const jump = () => {
      timer = setTimeout(() => scrollToSection(target, "auto"), 100);
    };
    if (document.readyState === "complete") jump();
    else window.addEventListener("load", jump, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", jump);
    };
  }, []);

  const select = (id) => {
    setActive(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  // Arrow keys move between tabs, as in the WAI-ARIA tabs pattern.
  const onKeyDown = (event) => {
    const index = tabs.findIndex((tab) => tab.id === active);
    let next = null;
    if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
    if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
    if (event.key === "Home") next = tabs[0];
    if (event.key === "End") next = tabs[tabs.length - 1];
    if (!next) return;
    event.preventDefault();
    select(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <div id="promotions-offers" className="relative scroll-mt-24">
      <div className="relative z-10 mx-auto max-w-4xl px-4 pt-12 sm:px-6 md:pt-16 lg:px-8">
        <div
          role="tablist"
          aria-label="Promotions"
          onKeyDown={onKeyDown}
          className="grid grid-cols-1 gap-2 rounded-[1.75rem] border border-border/90 bg-white/50 p-2 shadow-[0_12px_36px_rgba(31,41,55,0.06)] backdrop-blur-md sm:grid-cols-2"
        >
          {tabs.map((tab) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                ref={(el) => (tabRefs.current[tab.id] = el)}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(tab.id)}
                className={`group flex items-center gap-4 rounded-[1.35rem] px-4 py-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2 sm:px-5 ${
                  selected
                    ? "border border-accent-1/50 bg-white shadow-[0_10px_28px_rgba(126,217,87,0.18)]"
                    : "border border-transparent hover:bg-white/60"
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300 ${
                    selected
                      ? "bg-linear-to-br from-accent-1 to-accent-2 text-white"
                      : "bg-accent-1/12 text-accent-2 group-hover:bg-accent-1/20"
                  }`}
                >
                  <Icon icon={tab.icon} className="text-xl" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className={`font-semibold ${selected ? "text-text" : "text-text/75"}`}>{tab.label}</span>
                    {tab.badge && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-70 motion-reduce:animate-none" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500" />
                        </span>
                        {tab.badge}
                      </span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-xs leading-5 text-text/60 sm:text-sm">{tab.caption}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {active === "year-end" ? (
        <div role="tabpanel" id="panel-year-end" aria-labelledby="tab-year-end">
          <YearEndIntro />
          <FundedAccountsSection />
          <TargetCompetitionSection />
        </div>
      ) : (
        <div role="tabpanel" id="panel-ongoing" aria-labelledby="tab-ongoing">
          <PromotionsGridSection />
          <PromotionsLoanInfoSection />
        </div>
      )}
    </div>
  );
};

export default PromotionsTabs;
