import { useEffect, useRef, useState } from "react";

/**
 * A custom two-part cursor: a small dot + a larger trailing ring that
 * grows when hovering interactive elements. Disabled on touch devices.
 *
 * Fades out (and lets the native cursor show) when the pointer leaves the
 * window or moves over an embedded iframe, where we can't track it.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  // Decide once, after mount, whether this is a fine-pointer device.
  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setEnabled(true);
    }
  }, []);

  // Run the cursor logic only once the elements actually exist.
  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("custom-cursor-active");

    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let mouseX = ringX;
    let mouseY = ringY;
    let raf = 0;
    let visible = false;

    function setVisible(v: boolean) {
      if (v === visible) return;
      visible = v;
      dot!.style.opacity = v ? "1" : "0";
      ring!.style.opacity = v ? "1" : "0";
      // Hand control back to the native cursor when we're hidden.
      document.documentElement.classList.toggle("custom-cursor-active", v);
    }

    function onMove(e: PointerEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot!.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      setVisible(true);

      const interactive = (e.target as HTMLElement)?.closest(
        "a, button, input, textarea, select, [data-cursor='hover']"
      );
      ring!.classList.toggle("cursor-grow", !!interactive);
    }

    // Moving onto an iframe (or out of the window) fires mouseleave on the
    // document — fade out so the embed's own cursor can take over.
    function onLeave() {
      setVisible(false);
    }
    function onEnter() {
      setVisible(true);
    }

    function loop() {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      ring!.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("pointermove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("blur", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("blur", onLeave);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        style={{ opacity: 0, willChange: "transform" }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-1 -mt-1 h-2 w-2 rounded-full bg-white mix-blend-difference transition-opacity duration-200"
      />
      <div
        ref={ringRef}
        style={{ opacity: 0, willChange: "transform" }}
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[100] -ml-5 -mt-5 h-10 w-10 rounded-full border border-white/60 mix-blend-difference transition-[width,height,margin,background,opacity] duration-200"
      />
      <style>{`
        .cursor-ring.cursor-grow {
          width: 4rem; height: 4rem;
          margin-left: -2rem; margin-top: -2rem;
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.9);
        }
      `}</style>
    </>
  );
}
