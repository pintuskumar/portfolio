import { motion, useReducedMotion, type Variants } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { Section, SectionHeading } from "./Section";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { EASE, SPRING, stagger, staggerItem, viewportOnce } from "@/lib/motion";

const sheenVariants: Variants = {
  hidden: { opacity: 0, transform: "translateX(-160%)" },
  visible: {
    opacity: [0, 0.55, 0],
    transform: ["translateX(-160%)", "translateX(360%)"],
    transition: { duration: 0.7, delay: 0.12, ease: EASE, times: [0, 0.35, 1] },
  },
};

const stampVariants: Variants = {
  hidden: { opacity: 0, transform: "translateY(4px) scale(0.92)" },
  visible: {
    opacity: 1,
    transform: "translateY(0px) scale(1)",
    transition: { ...SPRING, delay: 0.22 },
  },
};

const instantVariants: Variants = {
  hidden: { opacity: 1, transform: "none" },
  visible: { opacity: 1, transform: "none", transition: { duration: 0 } },
};

const hiddenSheenVariants: Variants = {
  hidden: { opacity: 0, transform: "translateX(-160%)" },
  visible: { opacity: 0, transform: "translateX(-160%)", transition: { duration: 0 } },
};

export function Achievements() {
  const reduceMotion = useReducedMotion();
  const cardVariants = reduceMotion ? instantVariants : staggerItem;
  const activeSheenVariants = reduceMotion ? hiddenSheenVariants : sheenVariants;
  const activeStampVariants = reduceMotion ? instantVariants : stampVariants;

  return (
    <Section id="achievements">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          number="04"
          eyebrow="achievements"
          title="milestones unlocked"
          accent="unlocked"
          meta="cat ~/.achievements"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger}
          className="terminal-window terminal-window-hover"
        >
          <div className="terminal-header">
            <div className="terminal-dot terminal-dot-red" />
            <div className="terminal-dot terminal-dot-yellow" />
            <div className="terminal-dot terminal-dot-green" />
            <span className="text-xs text-muted-foreground font-mono ml-2">~/.achievements</span>
          </div>
          <div className="p-4 font-mono text-xs">
            <div className="text-muted-foreground mb-3">$ ls -la ~/.achievements/</div>
            <div className="grid gap-2">
              {ACHIEVEMENTS.map((ach) => (
                <motion.div
                  key={ach.title}
                  variants={cardVariants}
                  whileHover={reduceMotion ? undefined : { y: -3, transition: SPRING }}
                  className="achievement-card flex items-center gap-3 p-3 rounded border border-border bg-secondary/30 hover:border-primary/30 hover:bg-primary/5 transition-[border-color,background-color] group relative overflow-hidden"
                >
                  <motion.span
                    aria-hidden="true"
                    variants={activeSheenVariants}
                    className="achievement-sheen absolute inset-y-0 left-0 w-1/2 pointer-events-none"
                  />
                  <div className="relative z-[1]">
                    <ach.icon size={16} className="text-accent flex-shrink-0 group-hover:text-primary transition-[color,transform] duration-300 group-hover:scale-125" />
                  </div>
                  <div className="relative z-[1] flex-1 min-w-0">
                    <div className="text-foreground font-medium truncate">{ach.title}</div>
                    <div className="text-muted-foreground text-[10px]">{ach.issuer} · {ach.year}</div>
                  </div>
                  <motion.div
                    variants={activeStampVariants}
                    className="relative z-[1] flex items-center gap-1 text-terminal-green/80"
                  >
                    <BadgeCheck size={12} />
                    <span className="text-[9px] font-semibold">Verified</span>
                  </motion.div>
                  <span className="relative z-[1] text-muted-foreground/40 text-[9px] flex-shrink-0">{ach.file}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-3 text-muted-foreground/50">
              <span className="text-terminal-green">❯</span> <span className="animate-blink text-terminal-green">█</span>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
