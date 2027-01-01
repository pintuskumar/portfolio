import { useRef } from "react";
import { Linkedin, Github, Download } from "lucide-react";
import { motion, useInView as useMotionInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { HERO_COMMANDS, PROFILE } from "@/data/portfolio";
import { TerminalLine } from "./TerminalLine";
import { useCountUp } from "@/hooks/useCountUp";
import { track } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { AnimatedWords } from "@/components/motion/AnimatedWords";
import { Magnetic } from "@/components/motion/Magnetic";
import { EASE, SPRING_HERO_EXIT, SPRING_SOFT } from "@/lib/motion";

function SocialProofBar() {
  const ref = useRef(null);
  const isInView = useMotionInView(ref, { once: true, margin: "-40px" });
  const contributions = useCountUp(120, isInView, 1200);
  const certifications = useCountUp(4, isInView, 800);
  const projects = useCountUp(PROFILE.projects, isInView, 1000);

  return (
    <div
      ref={ref}
      className="mt-6 flex items-center gap-3 font-mono text-[10px] text-muted-foreground/60 flex-wrap animate-fade-in tabular"
      style={{ animationDelay: "1.2s", animationFillMode: "both" }}
    >
      <span className="flex items-center gap-1">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-terminal-green" />
        <span className="text-foreground/70">{contributions}+</span> contributions this year
      </span>
      <span className="text-border">·</span>
      <span className="flex items-center gap-1">
        <span className="text-foreground/70">{certifications}</span> certifications
      </span>
      <span className="text-border">·</span>
      <span className="flex items-center gap-1">
        <span className="text-foreground/70">{projects}</span> projects
      </span>
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const heroVisible = useMotionInView(heroRef, { amount: 0.05 });
  const { scrollY: pageScrollY } = useScroll();
  const backgroundY = useTransform(pageScrollY, (value) => value * 0.1);
  const orbY = useTransform(pageScrollY, (value) => value * -0.15);

  // Spring-damped portrait parallax — page-scroll driven, not scroll listener.
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });
  const portraitRaw = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const portraitY = useSpring(portraitRaw, SPRING_SOFT);
  // Hero exit: content scales/fades as it scrolls away.
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useSpring(useTransform(heroProgress, [0, 1], [1, 0.94]), SPRING_HERO_EXIT);
  const heroOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      data-motion-active={heroVisible}
      className="motion-region min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-20 dot-grid"
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(43_56%_54%/0.07),transparent_60%)]"
        style={reduced ? undefined : { y: backgroundY }}
      />
      <div
        aria-hidden
        className="hero-orb-shell absolute top-1/2 left-1/2"
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <motion.div className="h-full w-full" style={reduced ? undefined : { y: orbY }}>
          <div className="hero-orb" />
        </motion.div>
      </div>
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 w-full"
        style={{ scale: reduced ? 1 : heroScale, opacity: reduced ? 1 : heroOpacity }}
      >
        {/* Eyebrow + hairline */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-primary/80">
            Pintu&nbsp;Kumar&nbsp;— Studio
          </span>
          <span className="hairline-gold flex-1 max-w-[220px]" />
        </motion.div>

        {/* Editorial headline */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="font-serif text-[clamp(2.6rem,8vw,7rem)] leading-[1.04] tracking-[-0.03em] max-w-5xl hang-punct"
        >
          <AnimatedWords text="Full stack engineering," className="gold-leaf" delay={0.1} />
          <br />
          <AnimatedWords text="built with" className="italic text-foreground/95" delay={0.45} />{" "}
          <AnimatedWords text="precision" className="italic gradient-text" delay={0.65} />
          <span className="text-foreground/95">.</span>
        </motion.h1>
        <motion.span
          aria-hidden
          className="mt-4 block h-px w-full max-w-3xl origin-left bg-gradient-to-r from-primary/80 via-primary/35 to-transparent"
          initial={reduced ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
          className="mt-5 max-w-2xl font-sans text-base md:text-lg text-muted-foreground leading-relaxed"
        >
          Full Stack Software Developer in Andheri, Mumbai — 3.5 years building
          scalable web apps and AI products with React, TypeScript and Node.js.
          Hackathon winner, open to remote, hybrid and onsite roles across India.
        </motion.p>

        {/* Two-column: terminal + portrait */}
        <div className="mt-10 md:mt-14 flex flex-col md:flex-row items-start gap-10 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            className="flex-1 w-full order-2 md:order-1"
          >
            <div className="terminal-window terminal-window-hover relative">
              <div className="terminal-header">
                <div className="terminal-dot terminal-dot-red" />
                <div className="terminal-dot terminal-dot-yellow" />
                <div className="terminal-dot terminal-dot-green" />
                <span className="text-xs text-muted-foreground/80 font-mono ml-3">pintu@portfolio:~</span>
              </div>
              <div className="p-5 space-y-3 min-h-[180px]">
                {HERO_COMMANDS.map((c, i) => (
                  <TerminalLine key={i} command={c.cmd} output={c.output} delay={i * 2000 + 700} isLast={i === HERO_COMMANDS.length - 1} />
                ))}
              </div>
            </div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 3.6 } } }}
              className="flex gap-3 mt-6 flex-wrap"
            >
              <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}>
                <Magnetic className="inline-flex">
                  <motion.a
                    href={PROFILE.linkedin} target="_blank" rel="noreferrer"
                    onClick={() => track("social_click", { network: "linkedin", surface: "hero" })}
                    className="chip-hairline" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
                  >
                    <Linkedin size={12} /> linkedin
                  </motion.a>
                </Magnetic>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}>
                <Magnetic className="inline-flex">
                  <motion.a
                    href={PROFILE.github} target="_blank" rel="noreferrer"
                    onClick={() => track("social_click", { network: "github", surface: "hero" })}
                    className="chip-hairline" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
                  >
                    <Github size={12} /> github
                  </motion.a>
                </Magnetic>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}>
                <Magnetic className="inline-flex">
                  <Button asChild variant="luxury" size="sm" className="h-8 px-4">
                    <a
                      href="https://drive.google.com/file/d/1ZiNEgeE7038a4815wQosh7-aEIdzkUlz/view?usp=drivesdk"
                      download
                      onClick={() => track("resume_download", { surface: "hero" })}
                    >
                      <Download size={12} /> resume.pdf
                    </a>
                  </Button>
                </Magnetic>
              </motion.div>
            </motion.div>

            <SocialProofBar />
          </motion.div>

          <motion.div
            ref={portraitRef}
            className="flex-shrink-0 order-1 md:order-2 mx-auto md:mx-0"
            style={reduced ? undefined : { y: portraitY }}
          >
            <div className="relative">
              <motion.div
                className="relative overflow-hidden"
                initial={reduced ? false : { opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: 1, ease: EASE, delay: 0.3 }}
              >
                {!reduced && (
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(90deg,transparent_96%,hsl(var(--primary)/0.9)_100%)]"
                    initial={{ x: "-100%", opacity: 1 }}
                    animate={{ x: "0%", opacity: 0 }}
                    transition={{ x: { duration: 1, ease: EASE, delay: 0.3 }, opacity: { duration: 0.2, delay: 1.2 } }}
                  />
                )}
                <div className="editorial-frame w-44 h-44 md:w-56 md:h-56">
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.name}
                    width={224}
                    height={224}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-top rounded-[3px]"
                  />
                </div>
              </motion.div>
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE, delay: 1.05 }}
                className="absolute -bottom-3 -right-3 font-mono text-[10px] text-muted-foreground bg-card border border-border rounded px-2 py-1 tracking-wider"
              >
                status: <span className="text-terminal-green">● active</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
