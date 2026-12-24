# Theming

How dark/light MUI themes and fonts are wired in this portfolio.

## Lead

Brand colors, status colors, surfaces, and typography live under `theme/`. The app defaults to the dark theme.

Locked surfaces (v1.1 polish): dark background `#0F1419` / paper `#1A222C`; light background `#F7F9FC` / paper `#FFFFFF`. Primary remains `#1E90FF` (dark) / `#3D8FD9` (light).

**Typography (blend craft):** Fraunces = display/brand · IBM Plex Sans = body/UI · IBM Plex Mono = accents. CSS vars: `--font-fraunces`, `--font-ibm-plex-sans`, `--font-ibm-plex-mono`.

**Atmosphere:** `Atmosphere` is a fixed full-bleed radial/grain layer; `PageContainer` stays transparent so content does not paint a lighter “column.” Scrollbars are visually hidden via `html` + CssBaseline.

## Layout

| File | Role |
| --- | --- |
| `theme/fonts.ts` | `next/font` loaders — Server Components only; `variable` must be a string **literal** |
| `theme/fontTokens.ts` | Same CSS names for MUI `var(--…)` — keep in sync with `fonts.ts` literals |
| `theme/utils/typography.ts` | MUI `typography` using `var(--font-…)` — safe for client theme modules |
| `theme/utils/tokens.ts` | Brand primaries and status colors |
| `theme/index.ts` | `darkTheme` and `lightTheme` via `createTheme` |
| `theme/ThemeRegistry.tsx` | Client `ThemeProvider` + `CssBaseline` |

Provider order in `app/layout.tsx`:

```text
AppRouterCacheProvider → ThemeRegistry → children
```

Font variable **classes** from `theme/fonts.ts` are applied on `<html>`. MUI reads the same names through `var(...)` in typography.

## Status colors

Palette custom keys (see `theme/utils/theme.d.ts`): `status.onGoing`, `status.completed`.

## Color mode toggle

| Piece | Role |
| --- | --- |
| `theme/colorMode.ts` | Storage key + `ColorMode` type |
| `theme/ColorModeContext.tsx` | React context; reads/writes `localStorage` |
| `app/components/layout/ThemeToggle.tsx` | App bar control (44×44 touch target) |

- First visit (no stored value): **dark**
- Stored value: `light` or `dark` under `portfolio-color-mode`
- First client paint may briefly show dark before hydration applies a stored light preference (acceptable FOUC)
- Toggle writes `color-scheme` plus `html`/`body` background and text color so the canvas follows the in-app theme even when the OS prefers dark. `Atmosphere` paints `background.default` under the grain, not only translucent radials.

## Related

- [Stack](stack.md)
- [Project structure](project-structure.md)
