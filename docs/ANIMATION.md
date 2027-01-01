# Animation system

All motion uses `framer-motion`. Shared values live in `src/lib/motion.ts`; reusable pieces live in `src/components/motion/`.

## Tokens (`src/lib/motion.ts`)

| Token | Value | Use |
|---|---|---|
| `EASE` | `[0.22, 1, 0.36, 1]` | Default ease-out curve for entrances |
| `DUR.micro` | `0.18s` | Small UI feedback (not imported anywhere yet) |
| `DUR.enter` | `0.55s` | Element entrances (`fadeUp`, `staggerItem`, `Reveal`) |
| `DUR.page` | `0.35s` | Route transitions in `App.tsx` |
| `SPRING` | stiffness 300, damping 28 | Snappy interactive springs (not imported yet) |
| `SPRING_SOFT` | stiffness 90, damping 22, mass 0.6 | Soft scroll-linked motion (not imported; Hero inlines the same values) |

Variants and viewport config:

- `fadeUp`: opacity 0 → 1, y 24 → 0, `DUR.enter`, `EASE`. Takes a `custom` index `i` and delays by `i * 0.08s`.
- `stagger` / `staggerItem`: parent staggers children by 0.08s after a 0.08s delay; each item fades up 24px.
- `viewportOnce`: `{ once: true, amount: 0.2, margin: "-10% 0px" }`. Scroll reveals play once.

Note: `src/data/portfolio.ts` still exports an older `fadeUp` (y 40, 0.6s, ease `[0.25, 0.4, 0.25, 1]`) and `stagger` (0.1s). `Projects.tsx` imports `fadeUp` from there, not from `lib/motion`.

## Components (`src/components/motion/`)

- `Reveal`: wraps children, fades up by `y` (default 24px) on scroll into view with `viewportOnce`, `DUR.enter`, `EASE`. Props: `delay`, `y`, `className`. Under reduced motion it fades only (y = 0).
- `AnimatedWords`: masked word-by-word rise. Each word starts at `y: 110%`, `rotate: 4` and settles over 0.85s, staggered 0.09s per word, plus `delay`. The wrapper keeps the full text in `aria-label`; the animated words are `aria-hidden`. Under reduced motion it renders plain text.
- `TiltCard`: pointer tilt up to 6deg on both axes (spring stiffness 200, damping 20, perspective 900) and a 320px radial spotlight in `--primary` at 10% that follows the cursor and shows on `group-hover`. Also lifts `y: -4` on hover and scales to 0.99 on tap. Tilt only runs for `(pointer: fine)`; mouse leave resets to center. Under reduced motion, tilt, lift and tap scale are all off.

## Hero (`src/components/sections/Hero.tsx`)

- Entrance: eyebrow, headline, intro paragraph and terminal column fade up 8-16px on mount with ease `[0.22, 1, 0.36, 1]` (inlined, same as `EASE`), delays 0 / 0.1 / 0.35 / 0.5s.
- Headline: three `AnimatedWords` runs with delays 0.1, 0.45 and 0.65s.
- Portrait: scales 0.96 → 1 over 1s (delay 0.3s), then scroll parallax from +28px to -28px, smoothed by a spring matching `SPRING_SOFT` values.
- Exit: as the hero scrolls away, content scales 1 → 0.94 (spring stiffness 90, damping 24) and opacity drops 1 → 0.25.
- Background glow and orb move with `useParallax()` at 0.1x and -0.15x scroll speed.
- Social chips stagger in 0.12s apart after a 3.6s delay (after the terminal lines), with `y: -2` hover and 0.97 tap.
- Social proof counters use `useCountUp` once the bar is in view.

## Projects (`src/components/sections/Projects.tsx`)

- Filter buttons: `y: -1` hover, 0.96 tap. The active pill slides between buttons via `layoutId="project-filter-pill"` (spring stiffness 380, damping 32).
- Grid: `AnimatePresence mode="popLayout" initial={false}`. Cards enter with opacity 0 → 1, y 16 → 0 over 0.7s; delay is `i * 0.08s` capped at 0.4s. Cards exit to opacity 0, y 8.
- Each card is wrapped in `TiltCard`. Border and shadow changes on hover are CSS transitions (700ms).

## Reduced motion

- `App.tsx` wraps the app in `<MotionConfig reducedMotion="user">`, so framer-motion drops transform and layout animation when the OS asks for reduced motion.
- `Reveal`, `AnimatedWords` and `TiltCard` also check `useReducedMotion()` explicitly (see above).
- Non-framer code checks `matchMedia("(prefers-reduced-motion: reduce)")`: `useParallax` (no scroll listener), `useCountUp`, `CursorCompanion`, `LoadingScreen`, `WordmarkIntro`, `pages/Index.tsx`.
- CSS animations have `@media (prefers-reduced-motion: reduce)` overrides in `src/index.css`.

## Performance rules

- Animate `transform` and `opacity` with framer-motion. Colors, borders and shadows use CSS transitions. The one exception is the `TiltCard` spotlight, which updates a `background` gradient from motion values.
- Drive continuous motion with motion values (`useScroll`, `useMotionValue`, `useTransform`, `useSpring`) so it bypasses React renders.
- Where a scroll listener is needed (`useParallax`), it is passive, throttled with `requestAnimationFrame`, and skips updates under 1px.
- Use `will-change: transform` only on elements that move continuously (portrait, animated words).
- Scroll reveals play once (`viewportOnce`). Cap stagger delays (Projects caps at 0.4s).
- Gate pointer effects to `(pointer: fine)` so touch devices skip them.
- Import new values from `src/lib/motion.ts` instead of inlining curves or durations.
