import React from "react";
import { Icon } from "@iconify/react";

import Button from "@/components/ui/Button";
import AnimatedContent from "@/components/ui/AnimatedContent";
import PromotionSteps from "@/components/promotions/PromotionSteps";
import PromotionTerms from "@/components/promotions/PromotionTerms";

const fundedTiers = [
  { name: "Starter Boost", capital: "$10,000", deposit: "$2,500", bestFor: "Traders testing larger lot sizes" },
  {
    name: "Pro Accelerator",
    capital: "$50,000",
    deposit: "$12,500",
    bestFor: "Active daily and swing traders",
    featured: true,
  },
  { name: "Elite Institutional", capital: "$100,000", deposit: "$25,000", bestFor: "High-volume and experienced traders" },
];

const howItWorks = [
  {
    title: "Select your capital tier",
    text: "Choose the $10,000, $50,000 or $100,000 Year-End Funded Account when you register or from your client dashboard.",
    icon: "solar:checklist-minimalistic-bold",
  },
  {
    title: "Trade at full capacity",
    text: "Use your upfront funded balance straight away to open larger positions, diversify across instruments and trade without volume limits.",
    icon: "solar:chart-2-bold",
  },
  {
    title: "Unlock full withdrawals",
    text: "When you’re ready to withdraw your profits, complete the minimum 25% account deposit to enable full withdrawals.",
    icon: "solar:wallet-money-bold",
  },
];

const termGroups = [
  {
    title: "The funded account",
    icon: "solar:wallet-bold",
    items: [
      "The funded amount is promotional trading capital for use on the EazyMarkets platform. It is not cash and cannot be withdrawn on its own.",
      "Daily and overall drawdown limits apply to every funded account and are confirmed by your Account Manager at activation.",
    ],
  },
  {
    title: "Deposit & withdrawals",
    icon: "solar:card-transfer-bold",
    items: [
      "To withdraw, deposit at least 25% of the funded amount: $2,500, $12,500 or $25,000 depending on the tier.",
      "How long the qualifying deposit must stay in the account, and any minimum trading volume before withdrawal, are confirmed at activation.",
    ],
  },
  {
    title: "Eligibility & deadline",
    icon: "solar:calendar-mark-bold",
    items: [
      "Claim before 31 December 2026, 23:59 GMT. The deadline for the 25% deposit is set out in your activation terms.",
      "Allocation is limited on every tier and subject to account verification and approval.",
      "Not available in jurisdictions where trading bonuses or credit promotions are restricted by local regulation.",
    ],
  },
];

const riskWarning =
  "Trading forex and CFDs carries a high risk of losing money rapidly due to leverage. Only trade with money you can afford to lose.";

const FundedAccountsSection = () => {
  return (
    <section id="funded-accounts" className="relative scroll-mt-24 py-16 md:py-20">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute left-[10%] top-[10%] h-56 w-56 rounded-full bg-accent-1/10 blur-[130px]" />
        <div className="absolute right-[6%] bottom-[10%] h-64 w-64 rounded-full bg-accent-2/10 blur-[145px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent
          direction="vertical"
          reverse={false}
          distance={90}
          threshold={0.1}
          config={{ tension: 50, friction: 25 }}
        >
          <div className="relative overflow-hidden rounded-4xl border border-border/85 bg-white/44 p-8 shadow-[0_18px_52px_rgba(31,41,55,0.08)] backdrop-blur-md sm:p-10 lg:p-14">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.70),rgba(255,255,255,0.38))]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(126,217,87,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(79,143,47,0.10),transparent_24%)]" />

            <div className="relative z-10">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.22em] text-accent-2">Year-End Promotion</p>
                <h2 className="mt-3 text-2xl font-semibold leading-tight md:text-4xl">Year-End Funded Accounts</h2>
                <p className="mt-5 text-sm leading-8 text-text/70 md:text-base">
                  Many traders hold back because their capital is limited. Start with an upfront funded balance of
                  $10,000, $50,000 or $100,000 and trade without volume limits. When you’re ready to take profits,
                  deposit 25% of the funded amount to unlock full withdrawals.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {fundedTiers.map((tier) => (
                  <div
                    key={tier.name}
                    className={`relative flex flex-col overflow-hidden rounded-3xl border bg-white/55 p-6 backdrop-blur-md shadow-[0_10px_28px_rgba(31,41,55,0.05)] ${
                      tier.featured ? "border-accent-2/60" : "border-border/85"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-text/55">{tier.name}</p>
                      {tier.featured && (
                        <span className="rounded-full bg-accent-2 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-3xl font-semibold tabular-nums text-text md:text-4xl">{tier.capital}</p>
                    <p className="mt-1 text-sm text-text/60">Upfront funded capital</p>

                    <ul className="mt-5 space-y-2.5 border-t border-border/80 pt-5">
                      <li className="flex items-start gap-3 text-sm leading-6 text-text/72">
                        <Icon icon="solar:alt-arrow-right-bold" className="mt-1 shrink-0 text-accent-2" />
                        <span>Unlimited trading volume</span>
                      </li>
                      <li className="flex items-start gap-3 text-sm leading-6 text-text/72">
                        <Icon icon="solar:alt-arrow-right-bold" className="mt-1 shrink-0 text-accent-2" />
                        <span>
                          <span className="font-medium tabular-nums text-text">{tier.deposit}</span> (25%) deposit to
                          unlock full withdrawals
                        </span>
                      </li>
                      <li className="flex items-start gap-3 text-sm leading-6 text-text/72">
                        <Icon icon="solar:alt-arrow-right-bold" className="mt-1 shrink-0 text-accent-2" />
                        <span>Best for: {tier.bestFor}</span>
                      </li>
                    </ul>

                    <div className="mt-auto pt-6">
                      <Button
                        type="button"
                        variant={tier.featured ? "primary" : "secondary"}
                        icon="solar:arrow-right-up-linear"
                        iconPosition="right"
                        className="w-full"
                        onClick={() =>
                          window.open("https://portal.eazymarkets.com/login", "_blank", "noopener,noreferrer")
                        }
                      >
                        Claim {tier.capital}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-8">
                <PromotionSteps steps={howItWorks} />
                <PromotionTerms groups={termGroups} riskWarning={riskWarning} />
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default FundedAccountsSection;
