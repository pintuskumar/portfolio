import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE, DUR, viewportOnce } from "@/lib/motion";

export function Reveal({ children, delay = 0, className, y = 24 }: {
  children: ReactNode; delay?: number; className?: string; y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: DUR.enter, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
