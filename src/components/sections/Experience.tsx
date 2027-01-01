import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { GitBranch } from "lucide-react";
import { Section, SectionHeading } from "./Section";
import { EXPERIENCE, BRANCH_COLORS } from "@/data/portfolio";
import { EASE, fadeUp } from "@/lib/motion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

function CommitDot({
  progress,
  index,
  count,
  colorClass,
  reduced,
}: {
  progress: MotionValue<number>;
  index: number;
  count: number;
  colorClass: string;
  reduced: boolean;
}) {
  const threshold = (index + 0.45) / count;
  const opacity = useTransform(progress, [Math.max(0, threshold - 0.1), threshold], [0.28, 1]);
  const scale = useTransform(progress, [Math.max(0, threshold - 0.1), threshold], [0.78, 1]);

  return (
    <motion.span
      aria-hidden="true"
      className={`relative z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-background ${colorClass}`}
      style={{ opacity: reduced ? 1 : opacity, scale: reduced ? 1 : scale }}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
    </motion.span>
  );
}

export function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 40%"],
  });
  const firstBranchProgress = useTransform(scrollYProgress, [0.1, 0.45], [0, 1]);
  const secondBranchProgress = useTransform(scrollYProgress, [0.5, 0.85], [0, 1]);

  return (
    <Section id="experience">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          number="03"
          eyebrow="experience"
          title="the journey"
          accent="journey"
          meta="git log --graph"
        />

        <div className="relative pl-12 md:pl-14" ref={timelineRef}>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 top-0 h-full w-12 overflow-visible md:w-14"
            viewBox="0 0 56 100"
            preserveAspectRatio="none"
          >
            <path
              d="M28 0 V100"
              fill="none"
              stroke="hsl(var(--border) / 0.45)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <motion.path
              d="M28 0 V100"
              fill="none"
              stroke="url(#experience-line-gradient)"
              strokeLinecap="round"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: reduced ? 1 : scrollYProgress }}
            />
            <motion.path
              d="M28 18 C8 18 8 34 28 40"
              fill="none"
              stroke="hsl(var(--terminal-purple) / 0.7)"
              strokeLinecap="round"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: reduced ? 1 : firstBranchProgress }}
            />
            <motion.path
              d="M28 55 C48 55 48 72 28 79"
              fill="none"
              stroke="hsl(var(--terminal-cyan) / 0.65)"
              strokeLinecap="round"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: reduced ? 1 : secondBranchProgress }}
            />
            <defs>
              <linearGradient id="experience-line-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="hsl(var(--primary) / 0.9)" />
                <stop offset="0.58" stopColor="hsl(var(--terminal-purple) / 0.75)" />
                <stop offset="1" stopColor="hsl(var(--terminal-cyan) / 0.55)" />
              </linearGradient>
            </defs>
          </svg>

          <div className="space-y-6">
            <TooltipProvider delayDuration={300}>
              {EXPERIENCE.map((exp, i) => {
                const branchColor = BRANCH_COLORS[exp.branch] || BRANCH_COLORS.main;
                return (
                  <motion.div
                    key={`${exp.hash}-${exp.company}`}
                    variants={fadeUp}
                    custom={i}
                    className="relative cursor-pointer"
                    onClick={() => setExpanded(expanded === i ? null : i)}
                  >
                    <div className="absolute -left-12 top-3 flex w-12 items-center justify-center md:-left-14 md:w-14">
                      <CommitDot
                        progress={scrollYProgress}
                        index={i}
                        count={EXPERIENCE.length}
                        colorClass={branchColor.text}
                        reduced={Boolean(reduced)}
                      />
                    </div>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="space-y-1 rounded border border-border bg-card p-4 font-mono text-xs transition-colors hover:border-primary/30">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="text-accent">{exp.hash}</span>
                            <span className={`branch-badge ${branchColor.text} ${branchColor.bg} ${branchColor.border}`}>
                              <GitBranch size={10} /> {exp.branch}
                            </span>
                            <span className="text-muted-foreground">{exp.duration}</span>
                          </div>
                          <div className="text-sm font-semibold text-foreground">{exp.position}</div>
                          <div className="text-muted-foreground">{exp.company}</div>
                          <AnimatePresence initial={false}>
                            {expanded === i && (
                              <motion.div
                                initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                                animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                                exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                                transition={{ duration: reduced ? 0.18 : 0.3, ease: EASE }}
                                className="overflow-hidden"
                              >
                                <div className="mt-3 border-t border-border pt-3">
                                  <div className="mb-1 text-terminal-green">+ diff --git</div>
                                  <div className="leading-relaxed text-muted-foreground">{exp.summary}</div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                          <div className="mt-1 text-[10px] text-muted-foreground/50">
                            {expanded === i ? "click to collapse" : "click to show diff"}
                          </div>
                        </div>
                      </TooltipTrigger>
                      {expanded !== i && (
                        <TooltipContent side="right" className="hidden max-w-xs font-mono text-xs md:block">
                          <p className="text-muted-foreground">{exp.summary}</p>
                        </TooltipContent>
                      )}
                    </Tooltip>
                  </motion.div>
                );
              })}
            </TooltipProvider>
          </div>
        </div>
      </div>
    </Section>
  );
}
