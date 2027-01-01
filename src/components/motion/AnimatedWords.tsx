import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Word-by-word rise. No overflow mask: background-clip:text (gold-leaf /
 * gradient-text) breaks when transformed children sit inside a clipped
 * parent, and tight serif line-height clips ascenders/descenders.
 * The class is applied per word so gradient text renders correctly.
 */
export function AnimatedWords({ text, className, delay = 0 }: {
  text: string; className?: string; delay?: number;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  if (reduced) return <span className={className}>{text}</span>;
  return (
    <span aria-label={text} role="text">
      {words.map((w, i) => (
        <motion.span
          key={i}
          aria-hidden
          className={`inline-block will-change-transform ${className ?? ""}`}
          initial={{ opacity: 0, y: "0.45em", rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.85, delay: delay + i * 0.09, ease: EASE }}
        >
          {w}{i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}
