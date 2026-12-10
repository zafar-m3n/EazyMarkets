import { useEffect, useRef, useState } from "react";
import { Renderer, Program, Mesh, Triangle, Texture } from "ogl";

const vertexShader = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

// Draws a flag texture into a rectangle of the screen and bends it like cloth.
// The hoist (pole side) is at u = 0 and stays still; the fly end moves the most.
const fragmentShader = `
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec4 uRect;     // x, y, width, height of the flag, in 0..1 screen space (y up)
uniform vec4 uFade;     // x: fade-in start/end on X, z/w: fade-in start/end on Y
uniform float uOpacity;
uniform sampler2D uFlag;

varying vec2 vUv;

float ramp(float a, float b, float x) {
  float t = clamp((x - a) / (b - a), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

// Wind strength over time: a few out-of-step sines, so gusts build and drop without a visible loop.
float gust(float t) {
  return 1.0 + 0.2 * sin(t * 0.63) + 0.14 * sin(t * 1.71 + 1.3) + 0.08 * sin(t * 3.37 + 0.4);
}

// Vertical displacement of the cloth at (u, y). tw is warped time, g the current gust strength.
float wave(float u, float y, float tw, float g) {
  float amp = smoothstep(-0.05, 1.0, u) * g;
  float d = sin(u * 6.5 - tw * 2.1 + y * 1.4) * 0.075
          + sin(u * 12.0 - tw * 3.0 - y * 2.2) * 0.026
          + sin(u * 3.0 - tw * 1.1) * 0.045
          + sin(y * 4.5 - tw * 1.6 + u * 2.0) * 0.015;
  // Quick flutter at the loose fly end, strongest in a gust.
  float flutter = sin(u * 21.0 - tw * 6.5 + y * 3.0) * 0.011 * u * u * (g * g);
  return d * amp + flutter;
}

void main() {
  vec2 s = gl_FragCoord.xy / uResolution;
  vec2 f = (s - uRect.xy) / uRect.zw;

  float u = f.x;
  float t = uTime;
  float g = gust(t);
  // Uneven wind: the waves speed up and slow down instead of rolling at a fixed pace.
  float tw = t * 1.15 + 0.5 * sin(t * 0.52) + 0.2 * sin(t * 1.37 + 2.1);

  float disp = wave(u, f.y, tw, g);
  float slope = (wave(u + 0.01, f.y, tw, g) - disp) / 0.01;

  // The whole flag drifts gently, as if floating on the wind.
  float bob = 0.012 * sin(t * 0.81) + 0.007 * sin(t * 1.93 + 0.7);

  // Slight perspective: the fly end reads as further away. Gusts tug the fly end out a little.
  float persp = 1.0 + u * 0.14;
  float tug = (g - 1.0) * 0.05 * u;
  vec2 uv = vec2(u * (1.0 - tug) + disp * 0.2, (f.y - 0.5) * persp + 0.5 + disp + bob * (0.4 + u));

  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    discard;
  }

  vec3 col = texture2D(uFlag, uv).rgb;

  // Light and shadow across the folds.
  float shade = clamp(0.86 + slope * 0.6, 0.35, 1.3);
  col *= shade;

  // Soft anti-aliased edges.
  float edge = smoothstep(0.0, 0.006, uv.y) * smoothstep(1.0, 0.994, uv.y) * smoothstep(1.0, 0.996, uv.x);

  float alpha = uOpacity * edge;
  alpha *= ramp(uFade.x, uFade.y, s.x);
  alpha *= ramp(uFade.z, uFade.w, s.y);

  gl_FragColor = vec4(col, alpha);
}
`;

function getLayout(width, height) {
  const mobile = width < 768;
  const w = mobile ? 1.5 : 1.1;
  const h = (w * width) / 2 / height; // keep the flag at 2:1 in pixels (wider on mobile = taller)
  const top = mobile ? 0.97 : 0.92;
  const x = mobile ? -0.25 : -0.05; // hoist just off the left edge, fly end just past the right

  return {
    rect: [x, top - h, w, h],
    // Desktop: the flag streams across the top of the hero, easing off slightly at the far right
    // (X ramp runs right-to-left) and fading out towards the headline below.
    // Mobile keeps it to the top of the hero.
    fade: mobile ? [1.25, 0.45, 0.5, 0.66] : [1.2, 0.75, 0.12, 0.42],
    opacity: mobile ? 0.85 : 0.9,
  };
}

function loadFlagCanvas(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      // Power-of-two size so WebGL1 can build mipmaps (smoother at small sizes).
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 512;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas);
    };
    img.onerror = reject;
    img.src = src;
  });
}

function WavingFlag({ src, className = "" }) {
  const containerRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new Renderer({
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      dpr: Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.5),
    });
    const gl = renderer.gl;

    if (!gl) {
      setFailed(true);
      return undefined;
    }

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    container.appendChild(gl.canvas);

    const texture = new Texture(gl);
    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      transparent: true,
      uniforms: {
        uTime: { value: 1.3 },
        uResolution: { value: [1, 1] },
        uRect: { value: [0, 0, 1, 1] },
        uFade: { value: [0, 1, 0, 1] },
        uOpacity: { value: 0 },
        uFlag: { value: texture },
      },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    let ready = false;
    let visible = true;
    let frameId = 0;
    let last = 0;

    const draw = () => {
      if (ready) renderer.render({ scene: mesh });
    };

    const resize = () => {
      const { offsetWidth: width, offsetHeight: height } = container;
      if (!width || !height) return;
      renderer.setSize(width, height);
      const layout = getLayout(width, height);
      program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
      program.uniforms.uRect.value = layout.rect;
      program.uniforms.uFade.value = layout.fade;
      program.uniforms.uOpacity.value = layout.opacity;
      draw();
    };

    const loop = (now) => {
      frameId = requestAnimationFrame(loop);
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      program.uniforms.uTime.value += dt;
      draw();
    };

    const start = () => {
      if (reducedMotion || frameId || !ready || !visible || document.hidden) return;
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

    let cancelled = false;
    loadFlagCanvas(src)
      .then((canvas) => {
        if (cancelled) return;
        texture.image = canvas;
        ready = true;
        resize();
        start();
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (gl.canvas.parentNode === container) container.removeChild(gl.canvas);
    };
  }, [src]);

  if (failed) {
    // No WebGL: show the flat flag with the same fade.
    return (
      <div className={className} aria-hidden="true">
        <img
          src={src}
          alt=""
          className="absolute -right-[4%] top-[6%] w-[110%] opacity-50 mask-[linear-gradient(to_bottom,black_30%,transparent_70%)] md:w-[62%] md:opacity-80 md:mask-[linear-gradient(to_right,transparent_0%,black_45%)]"
        />
      </div>
    );
  }

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}

export default WavingFlag;
