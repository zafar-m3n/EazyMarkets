import React from "react";
import { Icon } from "@iconify/react";

// Connected step timeline: horizontal on desktop, vertical on mobile.
function PromotionSteps({ steps, footer }) {
  const columns = { 3: "md:grid-cols-3", 4: "md:grid-cols-4" }[steps.length] || "md:grid-cols-3";

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/85 bg-white/55 p-6 backdrop-blur-md shadow-[0_10px_28px_rgba(31,41,55,0.05)] sm:p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-2/12 text-accent-2">
          <Icon icon="solar:route-bold" className="text-xl" />
        </div>
        <h3 className="text-lg font-semibold text-text">How It Works</h3>
      </div>

      <ol className={`mt-8 grid grid-cols-1 gap-8 md:gap-6 ${columns}`}>
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;

          return (
            <li key={step.title} className="relative pl-16 md:pl-0">
              {!isLast && (
                <>
                  {/* Mobile: vertical connector */}
                  <span
                    aria-hidden="true"
                    className="absolute left-6 top-14 -bottom-8 w-px bg-linear-to-b from-accent-2/50 to-accent-1/20 md:hidden"
                  />
                  {/* Desktop: horizontal connector */}
                  <span
                    aria-hidden="true"
                    className="absolute left-16 -right-6 top-6 hidden h-px bg-linear-to-r from-accent-2/50 to-accent-1/20 md:block"
                  />
                </>
              )}

              <div className="absolute left-0 top-0 md:static">
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-accent-1 to-accent-2 text-white shadow-[0_10px_24px_rgba(79,143,47,0.28)]">
                  <Icon icon={step.icon} className="text-xl" />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-white text-[11px] font-semibold tabular-nums text-accent-2">
                    {idx + 1}
                  </span>
                </div>
              </div>

              <p className="font-semibold text-text md:mt-5">{step.title}</p>
              <p className="mt-2 text-sm leading-7 text-text/70">{step.text}</p>
            </li>
          );
        })}
      </ol>

      {footer && (
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-accent-2/30 bg-accent-2/8 px-5 py-4 sm:items-center">
          <Icon icon="solar:user-speak-bold" className="mt-0.5 shrink-0 text-xl text-accent-2 sm:mt-0" />
          <p className="text-sm leading-7 text-text/75">{footer}</p>
        </div>
      )}
    </div>
  );
}

export default PromotionSteps;
