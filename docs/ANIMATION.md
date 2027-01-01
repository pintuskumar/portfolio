# Animation system

The portfolio uses `framer-motion` 12 for component motion and CSS for decorative effects. Shared values live in `src/lib/motion.ts`; reusable motion components live in `src/components/motion/`.

## Rules

- Import reusable curves, durations, springs, variants, and viewport settings from `src/lib/motion.ts`.
- Animate `transform` and `opacity` for Framer Motion entrances and interactions. Keep visual color, border, and shadow changes in CSS.
- Use one reveal controller per element. Do not wrap a component that already owns `initial`/`whileInView` behavior.
- Scroll reveals play once and use capped 0.08s item delays.
- Keep press feedback at `scale: 0.97` and indicator motion on the shared indicator spring.
- Respect the global reduced-motion setting and use `useReducedMotion()` where an effect needs an explicit transform-free fallback.

## Tokens (`src/lib/motion.ts`)

| Token | Value | Use |
|---|---|---|
| `EASE` | `[0.22, 1, 0.36, 1]` | Default ease-out curve for entrances |
| `DUR.micro` | `0.18s` | Small UI feedback, including the Navbar command palette |
| `DUR.enter` | `0.55s` | Element entrances (`fadeUp`, `staggerItem`, `Reveal`) |
| `DUR.page` | `0.35s` | Route transitions in `App.tsx` |
| `SPRING` | stiffness 300, damping 28 | Snappy interaction motion, including Achievement hover lift |
| `SPRING_SOFT` | stiffness 90, damping 22, mass 0.6 | Soft scroll-linked portrait motion |
| `SPRING_HERO_EXIT` | stiffness 90, damping 24 | Hero exit scale smoothing |
| `SPRING_INDICATOR` | stiffness 380, damping 32 | Shared-layout active indicators and filter pills |

Variants and viewport config:

- `fadeUp`: opacity 0 → 1, y 24 → 0, `DUR.enter`, `EASE`. Its `custom` index delays by `i * 0.08s`.
- `stagger`: starts child reveals after 0.08s and staggers them by 0.08s.
- `staggerItem`: opacity 0 → 1 and y 24 → 0 with `DUR.enter` and `EASE`.
- `viewportOnce`: `{ once: true, amount: 0.2, margin: "-10% 0px" }`.

`src/data/portfolio.ts` re-exports `fadeUp` and `stagger` from `src/lib/motion.ts` for backward compatibility. Components must import motion values directly from `src/lib/motion.ts`; portfolio data is no longer a second motion source.

## Components (`src/components/motion/`)

### `Reveal`

`Reveal` wraps content in a one-time in-view fade-up using `viewportOnce`, `DUR.enter`, and `EASE`. Props are `delay`, `y`, and `className`. When reduced motion is requested, it keeps the opacity transition and sets the starting y offset to zero.

Use `Reveal` for standalone content that has no existing in-view controller. Current section uses include:

- Blog cards, with delays capped at 0.32s.
- Testimonial slides, with delays capped at 0.24s.
- The Contact form/success region and social links.

`SectionHeading` is not wrapped in `Reveal` because it already owns a staggered `whileInView` reveal.

### `AnimatedWords`

`AnimatedWords` provides the Hero's masked word-by-word rise. It keeps the full text in `aria-label`, hides animated fragments from assistive technology, and renders plain text when reduced motion is requested.

### `TiltCard`

`TiltCard` provides pointer tilt, spotlight tracking, hover lift, and tap feedback for project cards. Pointer tracking runs only for a fine pointer. Reduced motion disables tilt, lift, and tap scale.

## Section behavior

### Hero (`src/components/sections/Hero.tsx`)

- Entrance elements use the shared `EASE` token with their existing editorial timings.
- The portrait uses `SPRING_SOFT`; the Hero exit scale uses `SPRING_HERO_EXIT` so both scroll-linked effects retain their intended damping.
- Social chips stagger after the terminal sequence and use `scale: 0.97` press feedback.
- Social proof counters start once their bar enters the viewport.

### Projects (`src/components/sections/Projects.tsx`)

- The filter controls use the shared `fadeUp` variant.
- The active filter pill moves through `layoutId="project-filter-pill"` with `SPRING_INDICATOR`.
- Filtered cards use `AnimatePresence mode="popLayout"`; item delays remain capped at 0.4s.
- Each project card retains its `TiltCard` interaction.

### Achievements (`src/components/sections/Achievements.tsx`)

- The terminal panel is the one-time `initial="hidden"` / `whileInView="visible"` stagger controller.
- Achievement cards use `staggerItem`.
- Cards lift 3px on hover with `SPRING`.

### Navbar (`src/components/sections/Navbar.tsx`)

- Desktop and mobile active indicators use `layoutId` and `SPRING_INDICATOR` (stiffness 380, damping 32).
- Navbar links and buttons use `whileTap={{ scale: 0.97 }}`.
- The Navbar entrance uses `DUR.enter` and `EASE`; the command palette uses `DUR.micro`.

### Blog, Testimonials, and Contact

- Their `SectionHeading` instances keep their existing internal `whileInView` animation.
- Blog cards and Testimonial slides use `Reveal` because they did not own a working in-view controller.
- Contact uses one `Reveal` around the form/success state region, so the `AnimatePresence mode="wait"` state swap remains separate from the scroll reveal. Social links use a second `Reveal`.

## Reduced motion

- `App.tsx` wraps the app in `<MotionConfig reducedMotion="user">`.
- `Reveal`, `AnimatedWords`, and `TiltCard` also use `useReducedMotion()` for explicit fallbacks.
- Non-Framer effects check `prefers-reduced-motion` where needed, including `useParallax`, `useCountUp`, `CursorCompanion`, `LoadingScreen`, `WordmarkIntro`, and `pages/Index.tsx`.
- CSS animation fallbacks live under `@media (prefers-reduced-motion: reduce)` in `src/index.css`.

## Performance checklist

- Prefer `transform` and `opacity` for motion.
- Drive continuous motion with motion values (`useScroll`, `useMotionValue`, `useTransform`, `useSpring`) instead of React state.
- Use `will-change: transform` only for continuously moving elements.
- Gate pointer effects to fine pointers.
- Use `viewportOnce` for one-time reveals and cap stagger delays.
- Import new motion values from `src/lib/motion.ts` instead of adding literal curves, durations, or duplicate variants.

## Phase 1-3 (1 Jan 2027)
Phase 1 Kiro sol: cursor MotionValues, hero portrait clip-path wipe, Magnetic CTAs, project panel reveals, focus/reduced-motion audit. Phase 2 Kiro sol (throttled at Skills): Experience scroll-drawn git graph, Projects parallax, heading reveals. Phase 3 Muse (Kiro throttled): RepoUniverse canvas, footer git line draw, contact terminal typewriter.
