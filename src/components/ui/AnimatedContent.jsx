import { useRef, useEffect, useState } from "react";
import { useSpring, animated } from "@react-spring/web";

// Site-wide timing for slide-in content. Call sites pass their own distance/config/delay/threshold,
// but these caps keep every section quick to appear, especially on phones:
const SPRING = { tension: 260, friction: 30 }; // settles in about 0.4–0.5s (the old soft spring took ~1.5–2s)
const MAX_DISTANCE = { mobile: 40, desktop: 60 }; // px of travel
const MAX_DELAY = 200; // ms; long staggers made later items lag behind
const MAX_THRESHOLD = 0.05; // start as soon as a sliver is visible, even for tall blocks
const ROOT_MARGIN = "0px 0px 15% 0px"; // ...and a little before it scrolls into view

const AnimatedContent = ({
  children,
  distance = 100,
  direction = "vertical",
  reverse = false,
  // A `config` prop may still be passed by older call sites; it's ignored so the shared SPRING applies.
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  threshold = 0.1,
  delay = 0,
}) => {
  const ref = useRef();
  const [settings] = useState(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const reducedMotion =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return { isMobile, reducedMotion };
  });
  // With reduced motion, content is simply shown.
  const [inView, setInView] = useState(settings.reducedMotion);

  const travel = Math.min(distance, settings.isMobile ? MAX_DISTANCE.mobile : MAX_DISTANCE.desktop);
  const wait = Math.min(delay, MAX_DELAY);

  useEffect(() => {
    if (!ref.current || inView) return undefined;

    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          timer = setTimeout(() => setInView(true), wait);
        }
      },
      { threshold: Math.min(threshold, MAX_THRESHOLD), rootMargin: ROOT_MARGIN },
    );

    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [threshold, wait, inView]);

  const directions = {
    vertical: "Y",
    horizontal: "X",
  };

  const springProps = useSpring({
    from: {
      transform: `translate${directions[direction]}(${reverse ? `-${travel}px` : `${travel}px`}) scale(${scale})`,
      opacity: animateOpacity ? initialOpacity : 1,
    },
    to: inView
      ? {
          transform: `translate${directions[direction]}(0px) scale(1)`,
          opacity: 1,
        }
      : undefined,
    config: SPRING,
    immediate: settings.reducedMotion,
  });

  return (
    <animated.div ref={ref} style={springProps}>
      {children}
    </animated.div>
  );
};

export default AnimatedContent;
