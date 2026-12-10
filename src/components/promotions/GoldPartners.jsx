import React from "react";
import joyalukkasLogo from "@/assets/partners/joyalukkas.webp";
import malabarLogo from "@/assets/partners/malabar.webp";

// The jewellers where 4X Target Competition winnings can be claimed in gold.
export const goldPartners = [
  { name: "Joyalukkas", logo: joyalukkasLogo },
  { name: "Malabar Gold & Diamonds", logo: malabarLogo },
];

// Two white logo tiles side by side. `size` "sm" is for the Home popup, "md" for the Promotions page.
const GoldPartners = ({ size = "md", className = "" }) => {
  const tile = size === "sm" ? "h-11 px-3" : "h-16 px-5";
  const logo = size === "sm" ? "max-h-6" : "max-h-9";

  return (
    <ul className={`grid grid-cols-2 gap-2 sm:gap-3 ${className}`}>
      {goldPartners.map((partner) => (
        <li
          key={partner.name}
          className={`flex items-center justify-center rounded-2xl border border-border bg-white shadow-[0_8px_22px_rgba(31,41,55,0.05)] ${tile}`}
        >
          <img
            src={partner.logo}
            alt={partner.name}
            loading={size === "sm" ? "eager" : "lazy"} // the popup opens 2s after load, so load its logos straight away
            decoding="async"
            className={`w-auto max-w-full object-contain ${logo}`}
          />
        </li>
      ))}
    </ul>
  );
};

export default GoldPartners;
