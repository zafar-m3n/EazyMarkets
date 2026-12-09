import React from "react";
import { Icon } from "@iconify/react";

// Terms grouped by topic, plus a separate risk warning.
// groups: [{ title, icon, items: [string] }]
function PromotionTerms({ groups, riskWarning }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/85 bg-white/55 backdrop-blur-md shadow-[0_10px_28px_rgba(31,41,55,0.05)]">
      <div className="flex flex-col gap-2 border-b border-border/80 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-2/12 text-accent-2">
            <Icon icon="solar:notes-bold" className="text-xl" />
          </div>
          <h3 className="text-lg font-semibold text-text">Terms & Eligibility</h3>
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-text/50">Please read before joining</p>
      </div>

      <div className="grid grid-cols-1 divide-y divide-border/70 md:grid-cols-3 md:divide-x md:divide-y-0">
        {groups.map((group) => (
          <div key={group.title} className="px-6 py-6 sm:px-8">
            <div className="flex items-center gap-2 text-accent-2">
              <Icon icon={group.icon} className="text-lg" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em]">{group.title}</p>
            </div>
            <ul className="mt-4 space-y-3">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-text/72">
                  <Icon icon="solar:check-circle-bold" className="mt-0.5 shrink-0 text-base text-accent-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {riskWarning && (
        <div className="flex items-start gap-3 border-t border-amber-200 bg-amber-50/80 px-6 py-4 sm:px-8">
          <Icon icon="solar:danger-triangle-bold" className="mt-0.5 shrink-0 text-lg text-amber-600" />
          <p className="text-sm leading-6 text-amber-900">
            <span className="font-semibold">Risk warning: </span>
            {riskWarning}
          </p>
        </div>
      )}
    </div>
  );
}

export default PromotionTerms;
