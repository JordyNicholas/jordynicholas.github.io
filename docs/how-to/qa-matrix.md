# Run the release QA matrix

Responsive × bilingual × theme checks before calling v1 done.

## Lead

Execute this matrix on a production build (`npm run build && npm start`) or the live URL. Log blockers as GitHub issues.

## Matrix

| Viewport | Locale | Theme | Pass? | Notes |
| --- | --- | --- | --- | --- |
| 375 | EN | dark | pass | Local prod `npm start` — no horizontal overflow |
| 375 | PT | dark | pass | Title/meta PT; CV → `jordy-nicholas-pt.pdf`; theme labels localized |
| 375 | EN | light | pass | Theme toggle works |
| 768 | EN | dark | pass | Nav + sections present |
| 768 | PT | light | pass | Spot-check |
| 1280+ | EN | dark | pass | Desktop nav visible |
| 1280+ | PT | light | pass | Spot-check |

Executed 2026-12-14 against local production build. No blockers filed.

## Per-cell checks

- No horizontal page scroll
- App bar: nav (or mobile menu), locale, theme, CV reachable
- All section anchors reachable (`#about` … `#contact`)
- Hero CTAs: projects, CV download, contact
- Contact: LinkedIn, Email, WhatsApp (`wa.me/5512982088663`), GitHub, CV
- Project GitHub links + status pill **text** visible
- Skills chips wrap without clipping essential labels
- No raw next-intl keys on screen
- `prefers-reduced-motion`: large transforms disabled

## Related

- [Getting started](../tutorials/getting-started.md)
- [Accessibility](../reference/accessibility.md)
