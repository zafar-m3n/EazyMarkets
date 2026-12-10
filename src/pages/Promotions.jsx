import React, { useEffect, lazy, Suspense } from "react";

// Generic hero and CTA, with the year-end and ongoing promotions side by side in tabs.
import PromotionsHeroSection from "@/components/promotions/PromotionsHeroSection";
import PromotionsTabs from "@/components/promotions/PromotionsTabs";
const PromotionsCtaSection = lazy(() => import("@/components/promotions/PromotionsCtaSection"));

// Year-end campaign hero and CTA — kept for future campaigns. Uncomment to use instead of the generic ones.
// import YearEndHeroSection from "@/components/promotions/YearEndHeroSection";
// const YearEndCtaSection = lazy(() => import("@/components/promotions/YearEndCtaSection"));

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

      <PromotionsHeroSection />
      {/* <YearEndHeroSection /> */}

      {/* Year-End Offers (funded accounts, 4X Target Competition) | Ongoing Promotions (offer cards, Loan Program) */}
      <PromotionsTabs />

      <Suspense fallback={<div className="py-18 md:py-20" />}>
        <PromotionsCtaSection />
        {/* <YearEndCtaSection /> */}
      </Suspense>
    </div>
  );
};

export default Promotions;
