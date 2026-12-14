# Motion

Discrete landing animations and reduced-motion behavior.

## Lead

The portfolio uses Motion for React (`motion/react`) for a few intentional entrance moments—not continuous decoration.

## Behaviors

| Motion | Where | Notes |
| --- | --- | --- |
| Hero stagger | `HeroSection` | Name → chips → CTAs fade/slide in once |
| Section reveal | `Reveal` around landing sections | `whileInView`, once |
| Card hover lift | Experience / Projects papers | CSS transform; disabled under reduced motion |

`MotionConfig reducedMotion="user"` in `ThemeRegistry` turns off transform/layout animations when the OS asks for reduced motion; opacity fades may remain.

## Related

- [Sections](sections.md)
- [Theming](theming.md)
