import { useEffect, useRef } from "react";

// Decorative only: a rippling "chainmail" dot mesh, dense at the bottom and opening up as it rises, with a glowing chart line
// along the bottom of the hero. No symbols, prices or real data.

const GREEN = [126, 217, 87]; // accent-1 #7ed957
const DEEP_GREEN = [79, 143, 47]; // accent-2 #4f8f2f
const WHITE = [255, 255, 255];

const rgba = ([r, g, b], a) => `rgba(${r},${g},${b},${a})`;
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

// Dot colours from trough to crest: deep green -> green -> pale green highlight.
const DOT_SHADES = [
  DEEP_GREEN,
  mix(DEEP_GREEN, GREEN, 0.5),
  GREEN,
  mix(GREEN, WHITE, 0.45),
].map((c) => rgba(c, 1));

// ---------- Chart line ----------

// Smooth 1D value noise, deterministic.
function hash(n) {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

function noise(x) {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return hash(i) * (1 - u) + hash(i + 1) * u;
}

// Market-like line: a slow trend plus faster wiggles. Returns roughly -1..1.
function series(x, seed) {
  return (
    (noise(x * 0.9 + seed) - 0.5) * 1.4 +
    (noise(x * 2.6 + seed * 2.3) - 0.5) * 0.8 +
    (noise(x * 7.0 + seed * 4.1) - 0.5) * 0.35
  );
}

const lines = [
  { seed: 11.3, color: DEEP_GREEN, alpha: 0.4, width: 1.2, amp: 0.8, base: 0.9, speed: 0.05, fill: false },
  { seed: 47.9, color: WHITE, alpha: 0.12, width: 1, amp: 0.7, base: 0.93, speed: 0.035, fill: false },
  { seed: 3.7, color: GREEN, alpha: 1, width: 2, amp: 1, base: 0.91, speed: 0.07, fill: true },
];

// ---------- Chainmail grid ----------

// Height of the cloth-like sheet at world position (x, z).
function ripple(x, z, t) {
  return (
    0.13 * Math.sin(x * 1.1 + t * 0.9) +
    0.11 * Math.sin(z * 0.8 - t * 1.3) +
    0.06 * Math.sin((x + z) * 2.0 + t * 0.7)
  );
}

const RIPPLE_MAX = 0.3;
// The visible floor starts well away from the camera, so the nearest rows (bottom of the hero) stay
// tight instead of ballooning apart; a narrow near/far ratio keeps the spacing even all the way up.
const Z_NEAR = 3;
const Z_FAR = 12;
const CAMERA_HEIGHT = 1;

function HeroChartBackground({ className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const canvas = document.createElement("canvas");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let mobile = false;
    let time = 0;
    let frameId = 0;
    let last = 0;
    let visible = true;

    const resize = () => {
      width = container.offsetWidth;
      height = container.offsetHeight;
      if (!width || !height) return;
      mobile = width < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    // A sheet of dots lying flat, seen from above, receding to a horizon mid-hero. Every other row is
    // offset by half a step so the dots interlock like chainmail.
    const drawGrid = () => {
      const horizon = height * 0.56;
      const focal = ((height * 1.04 - horizon) * Z_NEAR) / CAMERA_HEIGHT; // nearest row sits at the bottom edge
      const zStep = mobile ? 0.11 : 0.12; // distance between rows (tall phone screens magnify rows more)
      const xStepBase = zStep * (mobile ? 0.6 : 0.45); // distance between dots in a row
      const travel = (time * 0.12) / zStep; // the sheet slides slowly towards the viewer
      const wraps = Math.floor(travel);
      const drift = (travel - wraps) * zStep;
      const fadeBand = height * 0.14;

      let m = 0;
      for (let z = Z_FAR; z >= Z_NEAR - zStep; z -= zStep, m++) {
        const zz = z - drift;
        if (zz < Z_NEAR - zStep) continue;

        const scale = focal / zz;
        const depth = 1 - (zz - Z_NEAR) / (Z_FAR - Z_NEAR); // 1 near, 0 far
        const size = Math.max(1, Math.min(2.6, 7.5 / zz));
        const halfSpan = (width / 2 + 20) / scale;
        // Distant rows blur together on screen, so draw every other dot there to save work.
        const xStep = zz > 8 ? xStepBase * 2 : xStepBase;
        const offset = (m + wraps) & 1 ? xStep / 2 : 0;
        const xStart = Math.ceil(-halfSpan / xStep) * xStep + offset;

        for (let x = xStart; x <= halfSpan; x += xStep) {
          const y = ripple(x * 3, zz, time) * 0.6;
          const sx = width / 2 + x * scale;
          const sy = horizon + (CAMERA_HEIGHT - y) * scale;
          if (sy < horizon || sy > height + 4) continue;

          // Fade out towards the horizon and in the far distance.
          const crest = (y / 0.6 + RIPPLE_MAX) / (2 * RIPPLE_MAX);
          const horizonFade = Math.min((sy - horizon) / fadeBand, 1);
          const alpha = horizonFade * (0.3 + depth * 0.7) * (0.5 + 0.5 * crest);
          if (alpha < 0.03) continue;

          ctx.fillStyle = DOT_SHADES[Math.min(DOT_SHADES.length - 1, Math.floor(crest * DOT_SHADES.length))];
          ctx.globalAlpha = alpha;
          ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tracePath = (line, step, scale, baseY, amp, offset) => {
      ctx.beginPath();
      for (let x = 0; x <= width + step; x += step) {
        const y = baseY - series(x * scale + offset, line.seed) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    };

    const drawLine = (line) => {
      const step = mobile ? 6 : 5;
      const scale = 1 / 260; // horizontal stretch of the curve
      const baseY = height * line.base;
      const amp = height * 0.075 * line.amp;
      const offset = time * line.speed;

      // Fade the line in and out at the left and right edges.
      const stroke = ctx.createLinearGradient(0, 0, width, 0);
      stroke.addColorStop(0, rgba(line.color, 0));
      stroke.addColorStop(0.12, rgba(line.color, line.alpha));
      stroke.addColorStop(0.88, rgba(line.color, line.alpha));
      stroke.addColorStop(1, rgba(line.color, 0));

      if (line.fill) {
        // Soft area fill under the main line.
        tracePath(line, step, scale, baseY, amp, offset);
        ctx.lineTo(width + step, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        const fill = ctx.createLinearGradient(0, baseY - amp, 0, height);
        fill.addColorStop(0, rgba(line.color, 0.2));
        fill.addColorStop(1, rgba(line.color, 0));
        ctx.fillStyle = fill;
        ctx.fill();

        // Wide, faint stroke underneath gives the glow without an expensive blur.
        tracePath(line, step, scale, baseY, amp, offset);
        ctx.strokeStyle = stroke;
        ctx.globalAlpha = 0.18;
        ctx.lineWidth = line.width * 5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else {
        tracePath(line, step, scale, baseY, amp, offset);
      }

      ctx.strokeStyle = stroke;
      ctx.lineWidth = line.width;
      ctx.lineJoin = "round";
      ctx.stroke();
    };

    function draw() {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      drawGrid();
      lines.forEach(drawLine);
    }

    const loop = (now) => {
      frameId = requestAnimationFrame(loop);
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      time += dt;
      draw();
    };

    const start = () => {
      if (reducedMotion || frameId || !visible || document.hidden) return;
      last = 0;
      frameId = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersectionObserver.observe(container);

    const onVisibilityChange = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibilityChange);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}

export default HeroChartBackground;
