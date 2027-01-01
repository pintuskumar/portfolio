import type { Variants } from "framer-motion";

/** Shared motion tokens — consensus of Codex/Cursor/Grok/Devin/Kiro review, 1 Jan 2027. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const DUR = { micro: 0.18, enter: 0.55, page: 0.35 } as const;
export const SPRING = { type: "spring", stiffness: 300, damping: 28 } as const;
export const SPRING_SOFT = { type: "spring", stiffness: 90, damping: 22, mass: 0.6 } as const;
export const SPRING_HERO_EXIT = { type: "spring", stiffness: 90, damping: 24 } as const;
export const SPRING_INDICATOR = { type: "spring", stiffness: 380, damping: 32 } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: DUR.enter, delay: i * 0.08, ease: EASE },
  }),
};

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: DUR.enter, ease: EASE } },
};

export const viewportOnce = { once: true, amount: 0.2, margin: "-10% 0px" } as const;
