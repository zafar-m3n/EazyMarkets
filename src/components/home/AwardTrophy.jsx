import React, { useEffect, useId, useState } from "react";

// An illustrated glass award on a pedestal, lit from above, with a slow shimmer of light across the glass.
// Each awarding body has its own trophy shape; colours vary per award. Drawn in SVG so it stays sharp
// and the engraving can be edited in code. The background is transparent so trophies share one stage.

const VIEW_W = 300;
const VIEW_H = 330; // ends just below the pedestal, so trophies of any size stand on the same floor line
const CX = VIEW_W / 2;
const BASE_Y = 290; // where the glass meets the pedestal

// Trophy shapes, one per awarding body.
//   outline: the glass; rim: the brightest edge, catching the light; cy: centre of the engraving;
//   rx: half the gap between the laurel branches; text: room for the engraving between them;
//   plinth: left/right of the pedestal; sparkles: [x, y, size] glints along the edges.
const SHAPES = {
  // Forex Expo Dubai: a tall slab with a raked top.
  slab: {
    outline: `M 60 118 L 240 60 L 234 ${BASE_Y} L 66 ${BASE_Y} Z`,
    rim: "M 60 118 L 240 60",
    cy: 186,
    rx: 66,
    text: 100,
    plinth: [50, 250],
    sparkles: [[240, 60, 8], [62, 118, 5], [236, 210, 4]],
  },
  // Fazzaco Business Awards: an obelisk with a pointed crown.
  spire: {
    outline: `M 150 28 L 232 106 L 226 ${BASE_Y} L 74 ${BASE_Y} L 68 106 Z`,
    rim: "M 68 106 L 150 28 L 232 106",
    cy: 192,
    rx: 64,
    text: 98,
    plinth: [56, 244],
    sparkles: [[150, 28, 8], [232, 106, 5], [70, 230, 4]],
  },
  // Wiki Finance Expo: a rounded arch.
  arch: {
    outline: `M 70 ${BASE_Y} L 70 150 A 80 80 0 0 1 230 150 L 230 ${BASE_Y} Z`,
    rim: "M 70 150 A 80 80 0 0 1 230 150",
    cy: 184,
    rx: 64,
    text: 98,
    plinth: [56, 244],
    sparkles: [[150, 70, 8], [214, 100, 5], [72, 240, 4]],
  },
  // Forex Trader's Summit: a crystal disc on a short stem.
  disc: {
    outline: `M 150 66 A 96 96 0 1 1 149.99 66 Z M 126 252 L 174 252 L 182 ${BASE_Y} L 118 ${BASE_Y} Z`,
    rim: "M 70 110 A 96 96 0 0 1 230 110",
    cy: 162,
    rx: 66,
    text: 98,
    plinth: [80, 220],
    sparkles: [[150, 66, 8], [232, 128, 5], [78, 214, 4]],
  },
};

const LINE_GAP = 15;

// One branch of a laurel wreath: paired leaves along an arc that curves round the engraving.
// side = -1 (left) or 1 (right).
function Laurel({ side, cy, rx, ry, color }) {
  const count = 8;
  const start = 118; // degrees, near the bottom of the arc
  const end = 222; // near the top, stopping short of the first line of text
  const leaves = [];
  const points = [];

  for (let i = 0; i < count; i++) {
    const t = ((start + ((end - start) * i) / (count - 1)) * Math.PI) / 180;
    const x = CX - side * Math.cos(t) * rx;
    const y = cy + Math.sin(t) * ry;
    // Direction the stem runs (towards the tip), mirrored for the right branch.
    const tangent = (Math.atan2(ry * Math.cos(t), -rx * Math.sin(t)) * 180) / Math.PI;
    const angle = side === -1 ? tangent : 180 - tangent;
    const size = 1 - (i / (count - 1)) * 0.35; // leaves shrink towards the tip
    points.push([x, y]);

    leaves.push(
      <ellipse
        key={`o${i}`}
        cx={x}
        cy={y}
        rx={6.4 * size}
        ry={2.5 * size}
        transform={`rotate(${angle + side * 38} ${x} ${y}) translate(${5 * size} 0)`}
        fill={color}
      />,
      <ellipse
        key={`i${i}`}
        cx={x}
        cy={y}
        rx={5.6 * size}
        ry={2.2 * size}
        transform={`rotate(${angle - side * 38} ${x} ${y}) translate(${5 * size} 0)`}
        fill={color}
        opacity="0.85"
      />,
    );
  }

  const stem = points.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [tipX, tipY] = points[points.length - 1];

  return (
    <g>
      <path d={stem} stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <ellipse cx={tipX} cy={tipY - 3} rx="2.2" ry="5" transform={`rotate(${side * 22} ${tipX} ${tipY - 3})`} fill={color} />
      {leaves}
    </g>
  );
}

// A four-pointed glint.
function Sparkle({ x, y, size, color }) {
  const s = size;
  const w = size * 0.22;
  return (
    <path
      d={`M ${x} ${y - s} L ${x + w} ${y - w} L ${x + s} ${y} L ${x + w} ${y + w} L ${x} ${y + s} L ${x - w} ${y + w} L ${x - s} ${y} L ${x - w} ${y - w} Z`}
      fill={color}
    />
  );
}

const SHIMMER_DUR = "5.5s";

// The moving light inside the glass: a slanted band of light that sweeps across, left to right.
function Shimmer({ id, begin }) {
  return (
    <polygon points="-70,0 -20,0 -80,340 -130,340" fill={`url(#${id("sheen")})`}>
      <animateTransform
        attributeName="transform"
        type="translate"
        values="0 0; 460 0; 460 0"
        keyTimes="0; 0.45; 1"
        dur={SHIMMER_DUR}
        begin={begin}
        repeatCount="indefinite"
      />
    </polygon>
  );
}

// Shrinks a line so it fits between the laurels (bold capitals are ~0.72em wide).
function fitSize(text, max, maxWidth) {
  return Math.min(max, maxWidth / (text.length * 0.72));
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

const AwardTrophy = ({ award, className = "", delay = 0 }) => {
  const uid = useId().replace(/:/g, "");
  const reducedMotion = usePrefersReducedMotion();
  const { accent, glow, kicker, lines, footer } = award;
  const shape = SHAPES[award.shape] || SHAPES.slab;
  const id = (name) => `${name}-${uid}`;

  const blockHeight = 20 + lines.length * LINE_GAP + 4;
  const textTop = shape.cy - blockHeight / 2 + 6;
  const footerY = textTop + blockHeight;
  const wreathCy = (textTop + footerY) / 2 - 2;
  const wreathRy = Math.max(30, blockHeight / 2 + 2); // taller wreath for three-line titles
  const [plinthL, plinthR] = shape.plinth;
  const plinthW = plinthR - plinthL;

  // Stagger the shimmer so neighbouring trophies don't flash in step.
  const begin = `${delay}s`;
  const animate = !reducedMotion;

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className={className}
      role="img"
      aria-label={award.alt}
      style={{ fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif", overflow: "visible" }}
    >
      <defs>
        <linearGradient id={id("beam")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={glow} stopOpacity="0" />
          <stop offset="22%" stopColor={glow} stopOpacity="0.5" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.30" />
          <stop offset="45%" stopColor={accent} stopOpacity="0.12" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={id("sheen")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("base")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b2530" />
          <stop offset="100%" stopColor="#080c11" />
        </linearGradient>
        <filter id={id("blur")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter id={id("soft")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <clipPath id={id("glassClip")}>
          <path d={shape.outline} />
        </clipPath>
      </defs>

      {/* Spotlight from above and the pool of light it casts */}
      <polygon
        points={`${CX - 40},-60 ${CX + 40},-60 ${CX + 150},${BASE_Y + 20} ${CX - 150},${BASE_Y + 20}`}
        fill={`url(#${id("beam")})`}
        filter={`url(#${id("blur")})`}
      >
        {animate && <animate attributeName="opacity" values="0.75;1;0.75" dur="6s" begin={begin} repeatCount="indefinite" />}
      </polygon>
      <ellipse cx={CX} cy={BASE_Y + 18} rx="130" ry="22" fill={accent} opacity="0.28" filter={`url(#${id("blur")})`} />

      {/* Glass */}
      <path d={shape.outline} fill={`url(#${id("glass")})`} />
      <g clipPath={`url(#${id("glassClip")})`}>
        <polygon points="40,20 100,20 20,330 -40,330" fill="#ffffff" opacity="0.08" />
        {animate ? (
          <Shimmer id={id} begin={begin} />
        ) : (
          // Reduced motion: a still highlight instead of moving light.
          <polygon points="70,0 120,0 60,340 10,340" fill={`url(#${id("sheen")})`} opacity="0.4" />
        )}
      </g>
      <path d={shape.outline} fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.2" />
      <path d={shape.rim} fill="none" stroke="#ffffff" strokeOpacity="0.95" strokeWidth="1.7" strokeLinecap="round">
        {animate && (
          <animate attributeName="stroke-opacity" values="0.65;1;0.65" dur="3.2s" begin={begin} repeatCount="indefinite" />
        )}
      </path>

      {/* Engraving */}
      <Laurel side={-1} cy={wreathCy} rx={shape.rx} ry={wreathRy} color="#f5f7fa" />
      <Laurel side={1} cy={wreathCy} rx={shape.rx} ry={wreathRy} color="#f5f7fa" />
      <text
        x={CX}
        y={textTop}
        textAnchor="middle"
        fill="#e8edf2"
        fontSize={fitSize(kicker, 7.5, shape.text + 30)}
        fontWeight="600"
        letterSpacing="0.6"
      >
        {kicker.toUpperCase()}
      </text>
      {lines.map((line, i) => (
        <text
          key={line}
          x={CX}
          y={textTop + 19 + i * LINE_GAP}
          textAnchor="middle"
          fill="#ffffff"
          fontSize={fitSize(line, 13, shape.text)}
          fontWeight="800"
          letterSpacing="0.3"
        >
          {line}
        </text>
      ))}
      <text
        x={CX}
        y={footerY}
        textAnchor="middle"
        fill="#e8edf2"
        fontSize={fitSize(footer, 8.5, shape.text - 8)}
        fontWeight="500"
        letterSpacing="0.8"
      >
        {footer.toUpperCase()}
      </text>

      {/* Glints that catch the light now and then */}
      {animate &&
        shape.sparkles.map(([x, y, size], i) => (
          <g key={i} opacity="0">
            <Sparkle x={x} y={y} size={size} color="#ffffff" />
            <animate
              attributeName="opacity"
              values="0;0;1;0;0"
              keyTimes="0;0.5;0.58;0.68;1"
              dur="5.5s"
              begin={`${delay + 0.4 + i * 0.9}s`}
              repeatCount="indefinite"
            />
          </g>
        ))}

      {/* Pedestal */}
      <rect x={plinthL} y={BASE_Y} width={plinthW} height="14" rx="3" fill={`url(#${id("base")})`} />
      <rect x={plinthL} y={BASE_Y} width={plinthW} height="1.6" fill={accent} opacity="0.9" />
      <rect x={plinthL} y={BASE_Y} width={plinthW} height="8" rx="3" fill={accent} opacity="0.35" filter={`url(#${id("soft")})`} />
      <path
        d={`M ${plinthL - 12} ${BASE_Y + 14} L ${plinthR + 12} ${BASE_Y + 14} L ${plinthR + 24} ${BASE_Y + 38} L ${plinthL - 24} ${BASE_Y + 38} Z`}
        fill={`url(#${id("base")})`}
      />
      <path d={`M ${plinthL - 12} ${BASE_Y + 14} L ${plinthR + 12} ${BASE_Y + 14}`} stroke={accent} strokeOpacity="0.6" strokeWidth="1.2" />
    </svg>
  );
};

export default AwardTrophy;
