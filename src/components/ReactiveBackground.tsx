import { useEffect, useRef } from "react";

/**
 * Full-screen animated background that reacts to:
 *  - mouse movement (a glowing orb follows the cursor)
 *  - scroll position (the whole field drifts + shifts hue)
 *
 * Rendered on a canvas with soft radial "aurora" blobs over the black base.
 * Lightweight (2D canvas, capped DPR) and respects reduced-motion.
 */
export default function ReactiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    const ctxMaybe = canvasEl.getContext("2d");
    if (!ctxMaybe) return;
    // Explicit non-null types so the nested animation closures stay happy.
    const canvas: HTMLCanvasElement = canvasEl;
    const ctx: CanvasRenderingContext2D = ctxMaybe;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Pointer (smoothed) and scroll state
    const pointer = { x: 0.5, y: 0.4 };
    const target = { x: 0.5, y: 0.4 };
    let scrollNorm = 0;

    type Blob = {
      baseX: number;
      baseY: number;
      r: number;
      hue: number;
      drift: number;
      phase: number;
    };

    // Two accent hues: violet (#7c5cff ~ 252) and cyan (#22d3ee ~ 188)
    const blobs: Blob[] = [
      { baseX: 0.2, baseY: 0.3, r: 0.55, hue: 252, drift: 0.6, phase: 0 },
      { baseX: 0.8, baseY: 0.25, r: 0.45, hue: 188, drift: 0.8, phase: 2 },
      { baseX: 0.5, baseY: 0.8, r: 0.6, hue: 268, drift: 0.5, phase: 4 },
      { baseX: 0.75, baseY: 0.7, r: 0.4, hue: 200, drift: 0.9, phase: 1 },
    ];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onPointerMove(e: PointerEvent) {
      target.x = e.clientX / width;
      target.y = e.clientY / height;
    }

    function onScroll() {
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      scrollNorm = Math.min(window.scrollY / max, 1);
    }

    let raf = 0;
    let t = 0;

    function frame() {
      t += reduceMotion ? 0 : 0.0032;

      // Ease pointer toward target for a silky follow
      pointer.x += (target.x - pointer.x) * 0.06;
      pointer.y += (target.y - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Deep base wash
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";

      const minDim = Math.min(width, height);

      for (let i = 0; i < blobs.length; i++) {
        const b = blobs[i];
        // Drift with time + scroll, nudged toward the cursor
        const wobbleX = Math.sin(t * b.drift + b.phase) * 0.06;
        const wobbleY = Math.cos(t * b.drift * 0.8 + b.phase) * 0.06;
        const scrollPull = (i % 2 === 0 ? 1 : -1) * scrollNorm * 0.18;

        const cx =
          (b.baseX + wobbleX + (pointer.x - 0.5) * 0.25 * (1 - i * 0.12)) *
          width;
        const cy =
          (b.baseY + wobbleY + scrollPull + (pointer.y - 0.5) * 0.25) * height;

        const radius = b.r * minDim;
        const hue = b.hue + scrollNorm * 30 + Math.sin(t + b.phase) * 8;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `hsla(${hue}, 90%, 62%, 0.5)`);
        grad.addColorStop(0.4, `hsla(${hue}, 85%, 55%, 0.18)`);
        grad.addColorStop(1, `hsla(${hue}, 80%, 50%, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bright reactive orb tightly following the cursor
      const ox = pointer.x * width;
      const oy = pointer.y * height;
      const oR = minDim * 0.22;
      const oGrad = ctx.createRadialGradient(ox, oy, 0, ox, oy, oR);
      oGrad.addColorStop(0, "hsla(210, 100%, 85%, 0.18)");
      oGrad.addColorStop(1, "hsla(210, 100%, 70%, 0)");
      ctx.fillStyle = oGrad;
      ctx.beginPath();
      ctx.arc(ox, oy, oR, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalCompositeOperation = "source-over";

      // Vignette to keep edges deep and text readable
      const vig = ctx.createRadialGradient(
        width / 2,
        height / 2,
        minDim * 0.3,
        width / 2,
        height / 2,
        minDim * 0.85
      );
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.7)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);

      raf = requestAnimationFrame(frame);
    }

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
