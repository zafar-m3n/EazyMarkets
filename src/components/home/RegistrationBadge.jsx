import ukFlag from "@/assets/flags/uk.svg";

const FLAG_WIDTH = 32;
const FLAG_HEIGHT = 16;
const SLICES = 10;
const SLICE_WIDTH = FLAG_WIDTH / SLICES;

// A small Union Jack cut into vertical slices that move on a staggered wave, so it ripples.
function RipplingFlag() {
  return (
    <span
      role="img"
      aria-label="Flag of the United Kingdom"
      className="relative inline-flex shrink-0"
      style={{ width: FLAG_WIDTH, height: FLAG_HEIGHT }}
    >
      {Array.from({ length: SLICES }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="block h-full animate-flag-wave motion-reduce:animate-none"
          style={{
            width: SLICE_WIDTH + 0.4,
            marginRight: -0.4,
            // Quoted: in production the small SVG is inlined as a data URL containing ' quotes,
            // which an unquoted url() can't hold (the flag silently disappeared).
            backgroundImage: `url("${ukFlag}")`,
            backgroundSize: `${FLAG_WIDTH}px ${FLAG_HEIGHT}px`,
            backgroundPosition: `-${i * SLICE_WIDTH}px 0`,
            animationDelay: `${-i * 0.12}s`,
            borderTopLeftRadius: i === 0 ? 2 : 0,
            borderBottomLeftRadius: i === 0 ? 2 : 0,
            borderTopRightRadius: i === SLICES - 1 ? 2 : 0,
            borderBottomRightRadius: i === SLICES - 1 ? 2 : 0,
          }}
        />
      ))}
    </span>
  );
}

function RegistrationBadge() {
  return (
    <a
      href="https://find-and-update.company-information.service.gov.uk/company/16156758"
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/6 py-1.5 pl-1.5 pr-4 backdrop-blur-md transition-colors duration-200 hover:border-accent-1/50 hover:bg-white/10"
    >
      <span className="flex h-8 items-center rounded-full bg-black/45 px-2.5">
        <RipplingFlag />
      </span>
      <span className="text-left leading-tight">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-1">
          United Kingdom
        </span>
        <span className="block text-xs text-white/80 sm:text-[13px]">
          Registered in England &amp; Wales · Company No. 16156758
        </span>
      </span>
    </a>
  );
}

export default RegistrationBadge;
