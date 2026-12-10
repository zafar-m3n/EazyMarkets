import React from "react";
// Needed again if the rotating slides are restored:
// import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import AnimatedContent from "@/components/ui/AnimatedContent";
import WavingFlag from "@/components/ui/WavingFlag";
import HeroChartBackground from "@/components/ui/HeroChartBackground";import RegistrationBadge from "@/components/home/RegistrationBadge";
import ukFlag from "@/assets/flags/uk.svg";

// Photo backgrounds — replaced by the waving UK flag. Uncomment (with the image block below) to restore.
// import useWidth from "@/hooks/useWidth";
// import hero1 from "@/assets/hero1.webp";
// import hero2 from "@/assets/hero2.webp";
// import hero3 from "@/assets/hero3.webp";
// import hero1Mobile from "@/assets/hero1Mobile.webp";
// import hero2Mobile from "@/assets/hero2Mobile.webp";
// import hero3Mobile from "@/assets/hero3Mobile.webp";

const heroSlides = [
  {
    // image: isMobile ? hero1Mobile : hero1,
    eyebrow: "Human Insight",
    title: "Trade with confidence guided by experience",
    description:
      "Combine market expertise with powerful platform tools designed to help traders read momentum, manage timing, and act with greater precision.",
    primaryButton: "Open Account",
    secondaryButton: "Explore Features",
    mobileOverlay: "bg-black/35",
    desktopOverlay: "md:bg-black/40",
  },
  // Slides 2 and 3 — disabled while the hero shows a single centred slide. Uncomment to restore rotation.
  // {
  //   image: isMobile ? hero2Mobile : hero2,
  //   eyebrow: "AI Intelligence",
  //   title: "Let AI uncover opportunities in real time",
  //   description:
  //     "Advanced trading intelligence scans fast-moving markets, detects patterns, and supports smarter decisions with speed, structure, and clarity.",
  //   primaryButton: "Get Started",
  //   secondaryButton: "See How It Works",
  //   mobileOverlay: "bg-black/45",
  //   desktopOverlay: "md:bg-black/50",
  // },
  // {
  //   image: isMobile ? hero3Mobile : hero3,
  //   eyebrow: "Global Markets",
  //   title: "Access modern trading built for active markets",
  //   description:
  //     "Trade in a professional environment with live data, intelligent execution support, and risk-aware tools built for serious market participation.",
  //   primaryButton: "Start Trading",
  //   secondaryButton: "Contact Us",
  //   mobileOverlay: "bg-black/45",
  //   desktopOverlay: "md:bg-black/50",
  // },
];

const HeroSection = ({ scrollToFeatures }) => {
  const slide = heroSlides[0];

  // Slide rotation — disabled while there is a single slide.
  // const [activeSlide, setActiveSlide] = useState(0);
  // const { width, breakpoints } = useWidth();
  // const isMobile = width < breakpoints.md;
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  //   }, 7500);
  //   return () => clearInterval(interval);
  // }, [heroSlides.length]);

  return (
    <section data-navbar-theme="dark" className="relative min-h-svh overflow-hidden bg-[#05080a]">
      {/* Photo slide backgrounds — replaced by the waving UK flag. Uncomment to restore.
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              activeSlide === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover object-center md:object-top"
            />

            <div className={`absolute inset-0 ${slide.mobileOverlay} ${slide.desktopOverlay}`} />

            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.52)_0%,rgba(0,0,0,0.34)_42%,rgba(0,0,0,0.14)_100%)] md:bg-[linear-gradient(90deg,rgba(0,0,0,0.48)_0%,rgba(0,0,0,0.28)_42%,rgba(0,0,0,0.10)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_24%)]" />
          </div>
        ))}
      </div>
      */}

      {/* Dark background with the waving UK flag on the left */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_75%,rgba(126,217,87,0.10),transparent_40%)]" />
        <WavingFlag src={ukFlag} className="absolute inset-0" />
        {/* Darkens the centre so the headline stays readable over the flag */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_55%,rgba(5,8,10,0.78)_0%,rgba(5,8,10,0.45)_55%,rgba(5,8,10,0)_100%)]" />
        {/* Decorative green particles and chart line along the bottom */}
        <HeroChartBackground className="absolute inset-0" />
      </div>

      {/* Fade into the light page below — removed so the dark hero fills the screen.
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent to-background" />
      */}

      <div className="relative mx-auto flex min-h-svh max-w-5xl flex-col items-center justify-center px-4 pb-16 pt-32 text-center sm:px-6 lg:px-8">
        <AnimatedContent direction="vertical" distance={40} threshold={0.2} config={{ tension: 52, friction: 24 }}>
          <RegistrationBadge />
        </AnimatedContent>

        {/* Eyebrow label — removed from the centred hero.
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-white/80 md:text-base">{slide.eyebrow}</p>
        */}

        <AnimatedContent
          direction="vertical"
          distance={70}
          delay={120}
          threshold={0.2}
          config={{ tension: 52, friction: 24 }}
        >
          <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            {slide.title}
          </h1>
        </AnimatedContent>

        <AnimatedContent
          direction="vertical"
          distance={70}
          delay={220}
          threshold={0.2}
          config={{ tension: 52, friction: 24 }}
        >
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/80 md:text-lg">
            {slide.description}
          </p>
        </AnimatedContent>

        <AnimatedContent
          direction="vertical"
          distance={70}
          delay={320}
          threshold={0.2}
          config={{ tension: 52, friction: 24 }}
        >
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              variant="primary"
              icon="mdi:flash"
              onClick={() => {
                window.open("https://portal.eazymarkets.com/signup", "_blank");
              }}
            >
              {slide.primaryButton}
            </Button>

            <Button variant="secondary" icon="mdi:chart-line" onClick={() => scrollToFeatures?.()}>
              {slide.secondaryButton}
            </Button>
          </div>
        </AnimatedContent>

        {/* Slide dots — disabled while there is a single slide.
        <div className="mt-10 flex items-center gap-3 lg:mt-0 lg:flex-col">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setActiveSlide(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                activeSlide === index ? "w-10 bg-white" : "w-3 bg-white/45 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        */}
      </div>
    </section>
  );
};

export default HeroSection;
