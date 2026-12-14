# Accessibility

Keyboard, focus, landmarks, and contrast expectations for the landing page.

## Lead

v1 targets WCAG AA contrast, visible focus, and keyboard use of the app bar and section controls. Status pills always include a text label (not color alone).

## Landmarks & skip link

| Piece | Role |
| --- | --- |
| `SkipLink` | First focusable control; jumps to `#main-content` |
| Sticky `AppBar` | Persistent chrome with primary `nav` |
| `main#main-content` | PageContainer as the main landmark |
| Section `h2` / card `h3` | Hierarchical headings per section |

## Focus

MUI `Mui-focusVisible` / `:focus-visible` outlines use the theme primary in both light and dark modes. Interactive controls keep a minimum ~44px height where buttons are used for CTAs.

## Related

- [Motion](motion.md) (reduced-motion)
- [Sections](sections.md)
