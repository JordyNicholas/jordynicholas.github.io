# Track A — Motion + light-mode atmosphere

## Goal

Finish the blend-craft presence layer: soft motion that reads intentional (not noisy), and a light theme that still feels atmospheric instead of flat paper.

## Place in roadmap

Ship order locked: **C → B → A**. Tracks C and B are merged. This is **A**.

| Track | Scope |
| --- | --- |
| C | Spoken voice; About panels; icons |
| B | Project detail README + stack by scope |
| **A (this)** | Nav entrance; section reveal polish; locale transition; light-mode atmosphere boost |

## Locks

- Honor `prefers-reduced-motion` via existing `MotionConfig reducedMotion="user"`
- Opacity / transform only — no layout thrash
- No purple glow, no continuous ambient loop noise, no hero clutter
- Atmosphere stays pointer-events none; never blocks UI
- Out: screenshot wiring (waits on prints); content rewrites

## Work

### 1. Light-mode atmosphere

Boost `Atmosphere` in light mode so dual radials + grain read clearly on the light canvas (opacity/coverage currently too shy). Keep dark mode roughly as-is; optional micro-tune only if contrast breaks.

### 2. Nav entrance

Soft one-shot entrance on the floating pill (fade + slight `y`). Desktop + mobile share the same header chrome — animate the pill box once on mount.

### 3. Section reveals

Keep `Reveal` on home sections. Small polish: slightly longer ease, optional `delay` prop for hero vs body if useful. Hero may get a single mount fade (not scroll-gated) so first paint isn’t empty then jump.

### 4. Locale transition

When EN ↔ PT flips, wrap navigation in `document.startViewTransition` when available; fallback = instant replace (current behavior). Prefer a short cross-fade of the document; no custom loading screen.

## Success

- Light theme shows visible blue atmosphere end-to-end
- Pill eases in once; sections reveal on scroll once
- Locale switch feels soft in supporting browsers
- Reduced-motion users get near-instant states
- Build/typecheck green; EN/PT + theme toggle still work
