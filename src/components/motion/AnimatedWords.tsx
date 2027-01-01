import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/** Masked word-by-word rise. Full text stays in aria-label for assistive tech. */
export function AnimatedWords({ text, className, delay = 0 }: {
  text: string; className?: string; delay?: number;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  if (reduced) return <span className={className}>{text}</span>;
  return (
    <span className={className} aria-label={text} role="text">
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "110%", rotate: 4 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.85, delay: delay + i * 0.09, ease: EASE }}
          >
            {w}{i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
