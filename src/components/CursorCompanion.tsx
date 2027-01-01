import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only cursor companion: a small gold dot trails the cursor with
 * spring physics; a hairline gold ring expands over interactive elements.
 * Disabled on touch, coarse pointers, and prefers-reduced-motion.
 */
export function CursorCompanion() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;
    setEnabled(true);

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let raf = 0;
    let hovering = false;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      const tag = (e.target as HTMLElement)?.closest("a, button, [role='button'], input, textarea, label, summary");
      const next = !!tag;
      if (next !== hovering) {
        hovering = next;
        ringRef.current?.classList.toggle("cursor-ring--hover", hovering);
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    const syncVisibility = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };

    syncVisibility();
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
    </>
  );
}

export default CursorCompanion;
