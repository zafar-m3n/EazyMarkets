import React from "react";

import AnimatedContent from "@/components/ui/AnimatedContent";
import PromotionSteps from "@/components/promotions/PromotionSteps";
import PromotionTerms from "@/components/promotions/PromotionTerms";
import GoldPartners from "@/components/promotions/GoldPartners";
import Icon from "@/components/ui/Icon";

const competitionTiers = [
  { tier: "Tier 1", loan: "$25,000", target: "$100,000", bonus: "$2,500" },
  { tier: "Tier 2", loan: "$50,000", target: "$200,000", bonus: "$5,000" },
  { tier: "Tier 3", loan: "$75,000", target: "$300,000", bonus: "$7,500" },
  { tier: "Tier 4", loan: "$150,000", target: "$600,000", bonus: "$15,000" },
];

const howItWorks = [
  {
    title: "Hit the 4X target",
    text: "Choose a loan tier and grow your account balance to 4 times your loan amount.",
    icon: "solar:target-bold",
  },
  {
    title: "Weekly updates",
    text: "Your Account Manager sends weekly updates on your progress and your standing in your tier.",
    icon: "solar:chart-square-bold",
  },
  {
    title: "Top 5 per tier win",
    text: "The first 5 traders on each tier to reach the target get a 10% bonus on their loan amount.",
    icon: "solar:cup-star-bold",
  },
  {
    title: "Cash out or claim gold",
    text: "Withdraw your total balance, including the bonus, to your bank, or claim the equal value at your nearest Joyalukkas or Malabar Gold & Diamonds.",
    icon: "solar:hand-money-bold",
  },
];

const termGroups = [
  {
    title: "Target & bonus",
    icon: "solar:target-bold",
    items: [
      "The 4X target is met when your account balance reaches 4 times your loan amount: $100,000, $200,000, $300,000 or $600,000 depending on the tier.",
      "The 10% bonus is calculated on the loan amount and goes only to the first 5 traders on each tier to reach the target, in order of completion.",
      "Progress and tier standings are confirmed through weekly updates from your Account Manager.",
    ],
  },
  {
    title: "Payout & assets",
    icon: "solar:hand-money-bold",
    items: [
      "Once the target is complete, the total balance, including the bonus, can be withdrawn to a local bank account in the client’s name.",
      "Asset claims are made at participating Joyalukkas or Malabar Gold & Diamonds showrooms for equal value, subject to the partner’s verification process.",
    ],
  },
  {
    title: "Eligibility & deadline",
    icon: "solar:calendar-mark-bold",
    items: [
      "Loan tiers are subject to eligibility, account verification and approval by EazyMarkets.",
      "Enter before 31 December 2026, 23:59 GMT. Your Account Manager confirms the full competition period and enrollment.",
      "Not available in jurisdictions where trading bonuses or credit promotions are restricted by local regulation.",
    ],
  },
];

const riskWarning =
  "Trading forex and CFDs carries a high risk of losing money rapidly due to leverage. Only trade with money you can afford to lose.";

const TargetCompetitionSection = () => {
  return (
    <section id="target-competition" className="relative scroll-mt-24 py-16 md:py-20">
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
                <p className="text-sm uppercase tracking-[0.22em] text-accent-2">Year-End Competition</p>
                <h2 className="mt-3 text-2xl font-semibold leading-tight md:text-4xl">4X Target Competition</h2>
                <p className="mt-5 text-sm leading-8 text-text/70 md:text-base">
                  Choose a loan tier, grow your balance to 4 times the loan amount, and race to be one of the first 5
                  traders on your tier to get there. Winners receive a 10% bonus on their loan amount.
                </p>
              </div>

              <div className="mt-10 overflow-hidden rounded-3xl border border-border/85 bg-white/55 backdrop-blur-md shadow-[0_10px_28px_rgba(31,41,55,0.05)]">
                {/* Tablet / desktop: table */}
                <table className="hidden w-full text-left text-sm md:table">
                  <caption className="sr-only">4X Target Competition tiers</caption>
                  <thead>
                    <tr className="border-b border-border/80 bg-accent-2/8 text-xs uppercase tracking-[0.16em] text-text/60">
                      <th scope="col" className="px-6 py-4 font-medium">Loan tier</th>
                      <th scope="col" className="px-6 py-4 font-medium">Loan amount</th>
                      <th scope="col" className="px-6 py-4 font-medium">4X target balance</th>
                      <th scope="col" className="px-6 py-4 font-medium">Winners</th>
                      <th scope="col" className="px-6 py-4 font-medium">10% bonus</th>
                    </tr>
                  </thead>
                  <tbody>
                    {competitionTiers.map((row) => (
                      <tr key={row.tier} className="border-b border-border/60 last:border-b-0">
                        <th scope="row" className="px-6 py-5 font-semibold text-text">{row.tier}</th>
                        <td className="px-6 py-5 tabular-nums text-text">{row.loan}</td>
                        <td className="px-6 py-5 tabular-nums font-semibold text-accent-2">{row.target}</td>
                        <td className="px-6 py-5 text-text/70">First 5 traders</td>
                        <td className="px-6 py-5 tabular-nums font-semibold text-text">{row.bonus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Mobile: stacked rows */}
                <ul className="divide-y divide-border/60 md:hidden">
                  {competitionTiers.map((row) => (
                    <li key={row.tier} className="p-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="font-semibold text-text">{row.tier}</p>
                        <p className="text-xs uppercase tracking-[0.14em] text-text/55">First 5 traders</p>
                      </div>
                      <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
                        <div>
                          <dt className="text-xs text-text/55">Loan</dt>
                          <dd className="mt-1 tabular-nums font-medium text-text">{row.loan}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-text/55">4X target</dt>
                          <dd className="mt-1 tabular-nums font-semibold text-accent-2">{row.target}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-text/55">10% bonus</dt>
                          <dd className="mt-1 tabular-nums font-medium text-text">{row.bonus}</dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Where winnings can be claimed in gold */}
              <div className="mt-6 flex flex-col gap-4 rounded-3xl border border-border/85 bg-white/55 p-5 shadow-[0_10px_28px_rgba(31,41,55,0.05)] backdrop-blur-md sm:p-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-3 md:max-w-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-1/12 text-accent-2">
                    <Icon icon="solar:hand-money-bold" className="text-xl" />
                  </span>
                  <div>
                    <p className="font-semibold text-text">Claim your winnings in gold</p>
                    <p className="mt-1 text-sm leading-6 text-text/65">
                      Cash out to your bank, or claim the equal value at a participating showroom.
                    </p>
                  </div>
                </div>
                <GoldPartners className="w-full md:w-auto md:min-w-105" />
              </div>

              <div className="mt-8 space-y-8">
                <PromotionSteps
                  steps={howItWorks}
                  footer="Ready to join? Speak to your Account Manager for full eligibility details, terms and tier enrollment."
                />
                <PromotionTerms groups={termGroups} riskWarning={riskWarning} />
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default TargetCompetitionSection;
