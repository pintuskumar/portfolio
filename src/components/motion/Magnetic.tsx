import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { SPRING } from "@/lib/motion";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  maxDisplacement?: number;
}

/** Fine-pointer CTA attraction capped at 8px, with a spring return to rest. */
export function Magnetic({ children, className, maxDisplacement = 8 }: MagneticProps) {
  const reduced = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, SPRING);
  const y = useSpring(targetY, SPRING);

  const reset = () => {
    targetX.set(0);
    targetY.set(0);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      reduced ||
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      reset();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const normalizedX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const normalizedY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    targetX.set(Math.max(-1, Math.min(1, normalizedX)) * maxDisplacement);
    targetY.set(Math.max(-1, Math.min(1, normalizedY)) * maxDisplacement);
  };

  return (
    <motion.div
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={reduced ? undefined : { x, y }}
    >
      {children}
    </motion.div>
  );
}
