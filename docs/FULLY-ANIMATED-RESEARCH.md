# Fully Animated Portfolio — Kiro Research (gpt-5.6-sol, 1 Jan 2027)

## 1) Gap analysis

The site already has more motion than most portfolios. The gap is **art direction and choreography**, not animation quantity.

Award-level sites usually add:

- **One memorable narrative mechanic.** Your current reveals, tilts, counters, glow, timeline and marquee work independently. Connect them through a “source code → commit → shipped product” story.
- **Stronger visual assets.** Project cards currently lean on patterns and gradients. SOTD-level work usually gives the projects the visual emphasis through screenshots, product footage or art-directed renders.
- **Pacing.** Every section currently announces itself similarly. Alternate calm editorial reading sections with one or two cinematic sequences.
- **Spatial continuity.** Route fades do not connect project cards to case studies. Shared image/title transitions would make navigation feel authored.
- **Performance discipline.** The fixed SVG noise, 90px blurred 720px orb, cursor updates through React state, multiple infinite animations and per-word MotionValues can accumulate GPU/main-thread cost.
- **SEO resilience.** Vite’s client-rendered routes are weaker than prerendered HTML for case studies and blog content. Motion should enhance visible semantic HTML, never determine whether content exists.

## 2) Signature moment per section

- **Hero:** Treat the terminal as a build sequence. Each command reveals one headline line, then a gold `clip-path: inset()` wipe develops the portrait. On exit, the portrait becomes a small “commit avatar” that travels into About.
- **About:** Two-column sticky story. Keep `about_me.py` pinned while prose scroll updates the highlighted code line and value. Use `useScroll` or `ScrollTrigger.create({ pin: true, scrub: 0.6 })`.
- **Skills:** “Dependency graph” instead of more progress bars. Hover/focus a skill to draw SVG paths to related projects using animated `pathLength`. Preserve the existing filter as the usable fallback.
- **Experience:** Draw the Git graph as the user scrolls. Branches split, commits activate and merge into `main`; the pinned right panel changes role details with cross-faded diffs.
- **Achievements:** Reveal certificates as restrained gold-foil sheets. Animate one sheen once, then stamp “verified” with scale/rotation and subtle haptic-like spring timing.
- **Projects:** Make this the main cinematic sequence: a desktop-only pinned horizontal gallery with large real screenshots. Scroll scrubs image crop, metadata and index; mobile remains a normal vertical list. Selecting a project uses a shared image/title transition into its case study.
- **Blog:** Editorial table of contents. Headlines slide beneath a fixed issue number; hovering/focusing reveals a masked excerpt and reading-time ruler.
- **Contact:** A terminal command such as `mail --to pintu` expands into the form. On success, replace generic confetti with a short packet travelling from visitor → server → delivered.
- **Footer:** Collapse the Git graph into the `~/pk` wordmark; stop the cursor blinking when it reaches “clean working tree.”

## 3) Advanced-technique rules

- Use pinned storytelling only for About, Experience and Projects. One pinned section after another feels like scroll jail.
- Horizontal scroll must map **vertical wheel movement to visual horizontal movement**, retain vertical DOM order, and disable below approximately 768px.
- Use GSAP `SplitText.create({ type: "lines,words", autoSplit: true })`, or the existing accessible word splitter. Keep one unsplit accessible label and mark fragments `aria-hidden`.
- Prefer `transform`, `opacity`, SVG `pathLength` and occasional `clip-path: inset()`. Avoid animating blur, shadows, width, height or filters every frame.
- Magnetic movement belongs only on primary CTAs. Enable with `(pointer: fine)`, cap displacement around 8px and drive MotionValues/CSS variables directly, not React state.
- Use the View Transition API, `document.startViewTransition()`, with a fallback to the existing `AnimatePresence`.
- Keep the preloader session-only and under 600ms, but replace fake progress with actual readiness or remove it. Never hold the hero for branding.
- **Sound: default off.** If added, require an explicit toggle, persist mute and initialize Web Audio only after user interaction. For this professional portfolio, sound has lower value than project imagery.

## 4) Library decisions and approximate gzip cost

- **Framer Motion 12:** keep it for components, springs, layout and route transitions. Already paid; do not duplicate basic motion in GSAP.
- **GSAP 3.13:** all plugins, including ScrollTrigger and SplitText, are now free. Add only for pinned orchestration and reliable text splitting. Approximate marginal cost: core **23KB**, ScrollTrigger **14–16KB**, SplitText **7–9KB gzip**. Dynamically import it when the first story section approaches.
- **Lenis:** approximately **4KB gzip**, but skip initially. Native scrolling is faster, more accessible and less fragile. Lenis does not create award quality by itself.
- **Three.js:** roughly **150–180KB gzip** before assets; R3F adds roughly **45–60KB**. Reject unless one WebGL scene becomes the defining concept.
- **Custom Canvas 2D:** no dependency cost and suitable for a restrained Git/data field. Pause via `IntersectionObserver` and `visibilitychange`; consider `OffscreenCanvas`.
- Prefer native CSS `animation-timeline: view()` as progressive enhancement, with Motion/ScrollTrigger fallback where browser coverage requires it.

## 5) Performance budget and measurement

Targets at the mobile field-data 75th percentile:

- LCP **≤2.0s**, INP **≤150ms**, CLS **≤0.05**
- Initial JS **≤180KB gzip**; animation additions **≤50KB**, lazy-loaded
- Initial CSS **≤50KB gzip**; hero media **≤150KB**
- No long task over **50ms**; animation scripting/rendering under **8ms/frame**

Self-host and subset the hero fonts, preload only the hero face, and convert the portrait/screenshots to responsive AVIF/WebP. Add `content-visibility:auto` below the fold. Replace cursor React state with MotionValues or CSS custom properties.

Measure before and after with Lighthouse mobile, WebPageTest, Chrome Performance/Rendering paint flashing, React Profiler and real-user `web-vitals` reporting. Test low-end Android, keyboard-only, 200% zoom and reduced motion.

## 6) Roadmap

**Phase 1, one day, 6–8 hours**

- Optimize cursor, orb/noise and infinite animations.
- Add hero portrait mask, heading line-draw and magnetic primary CTAs.
- Add real project screenshots with one-time image reveals.
- Audit every effect under reduced motion and keyboard focus.
- Record performance baselines and budgets.

**Phase 2, weekend, 14–18 hours**

- Build pinned Experience Git story and desktop Projects horizontal rail.
- Add SplitText line reveals and SVG skill relationships.
- Add View Transition project-card → case-study continuity.
- Implement mobile/static fallbacks and Playwright motion-accessibility tests.

**Phase 3, wow, 2–4 days**

- Build one signature Canvas/WebGL-free “repository universe” connecting commits, skills and projects.
- Add art-directed case-study media and scroll-controlled product footage.
- Refine choreography, preload only nearby assets and conduct a final frame-time/accessibility audit.

## 7) Avoid

Scroll hijacking, mandatory sound, cursor replacement, perpetual marquees, fake loading, animating every word, simultaneous full-screen blurs, gratuitous 3D, hidden SEO content, hover-only information, mobile pinning, unbounded `will-change`, and treating reduced motion as merely “faster motion.”

Sources: GSAP 3.13 release/licensing, MDN View Transitions and scroll-driven animations, web.dev Core Web Vitals and animation performance guidance.
