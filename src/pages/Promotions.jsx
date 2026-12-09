import React, { useEffect, lazy, Suspense } from "react";

// Standard promotions — disabled during the year-end campaign. Uncomment to re-enable.
// import PromotionsHeroSection from "@/components/promotions/PromotionsHeroSection";
// import PromotionsGridSection from "@/components/promotions/PromotionsGridSection";
// import PromotionsLoanInfoSection from "@/components/promotions/PromotionsLoanInfoSection";
// const PromotionsCtaSection = lazy(() => import("@/components/promotions/PromotionsCtaSection"));

// Year-end campaign (closes 31 December 2026, 23:59 GMT).
import YearEndHeroSection from "@/components/promotions/YearEndHeroSection";
import FundedAccountsSection from "@/components/promotions/FundedAccountsSection";
import TargetCompetitionSection from "@/components/promotions/TargetCompetitionSection";
const YearEndCtaSection = lazy(() => import("@/components/promotions/YearEndCtaSection"));

const Promotions = () => {
  useEffect(() => {
    document.title = "EazyMarkets | Promotions";
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-figtree text-text">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-28 top-28 h-64 w-64 rounded-full bg-accent-1/10 blur-[120px]" />
        <div className="absolute right-[8%] top-[18%] h-72 w-72 rounded-full bg-accent-2/10 blur-[140px]" />
        <div className="absolute bottom-[8%] left-[18%] h-80 w-80 rounded-full bg-accent-1/8 blur-[150px]" />
      </div>

      {/* Standard promotions — disabled during the year-end campaign. */}
      {/* <PromotionsHeroSection /> */}
      {/* <PromotionsGridSection /> */}
      {/* <PromotionsLoanInfoSection /> */}

      <YearEndHeroSection />
      <FundedAccountsSection />
      <TargetCompetitionSection />

      <Suspense fallback={<div className="py-18 md:py-20" />}>
        {/* <PromotionsCtaSection /> */}
        <YearEndCtaSection />
      </Suspense>
    </div>
  );
};

export default Promotions;
