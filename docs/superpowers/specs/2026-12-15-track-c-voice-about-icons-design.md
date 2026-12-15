# Track C — Spoken voice, About panels, tech icons

## Goal

Make the portfolio read like Jordy talking — direct, personal, fact-true — and give About a clear classified layout with icons so tech/practice rows aren’t raw text walls.

## Place in roadmap

Ship order locked: **C → B → A**.

| Track | Scope |
| --- | --- |
| **C (this spec)** | Full-site spoken rewrite (EN+PT); About 4 panels + icons; Skills icon chips |
| **B (later)** | Project detail README-style pages; stack by scope; images |
| **A (later)** | Nav scroll / locale motion; stronger light-mode atmosphere |

## Locks

- **Voice rewrite:** Full site EN+PT (Hero → Contact), not Hero/About only.
- **About structure:** **B** — short spoken lead + **4 scoped panels**.
- **Icons:** **C** — Simple Icons for languages/frameworks/cloud brands; MUI icons for practices / soft skills.
- **Delivery:** **Atomic by section** — one concern per PR; Jordy OKs copy before merge.
- **Truth rule:** Rephrase existing frozen facts only. No new employers, metrics, projects, or tools.

## Voice rules

- First person, contractions, concrete systems/stories.
- No brochure filler (“passionate,” “robust,” “cutting-edge,” “leverage,” empty “excited to”).
- PT-BR is natural spoken Portuguese, not calque-from-EN corporate.
- Portfolio stays a personal space: direct address is desired; ATS-formal tone is for the CV PDFs, not this site.

## Atomic PR order

1. **Hero** — spoken headline (and title line if needed); no layout rewrite required.
2. **About** — UI for 4 panels + icon rows + spoken lead/panel copy (EN+PT).
3. **Experience + Education** — spoken descriptions/bullets; layout unchanged.
4. **Skills** — icon map on tech chips; MUI on practice groups; trim brochure intros.
5. **Projects (landing)** — spoken supporting line / card-adjacent copy only. Detail README shape → Track B.
6. **Personal + Contact** — spoken Personal paragraph; Get in Touch invite line.

Each PR: update `messages/en.json` + `messages/pt.json` (and UI only when that step needs it). Merge only after Jordy OK on voice.

## About UI

**Lead:** 2–3 spoken sentences (from today’s intro energy — who you are / how you think about failure — without dumping the whole monologue).

**Panels (fixed ids):**

| Id | Title (EN draft intent) | Content source | Icon row type |
| --- | --- | --- | --- |
| `howIBuild` | How I build | Event-driven, alarms, contracts, Clean Architecture | Practice (MUI) |
| `cloudBackend` | Cloud & backend | AWS serverless, TS/Node, data/export | Tech (Simple Icons) |
| `frontend` | Frontend | React/Next, tests, honest UI↔API | Tech (Simple Icons) |
| `leadershipOps` | Leadership & ops | Maxion / cross-functional / playbooks | Practice (MUI) |

Panel chrome: icon header + title + short spoken blurb + `IconChip` row (`label` + `iconId`).

Replace today’s two-panel Engineer/Builder layout and the long paragraph wall as the primary About composition. Experience remains the place for long job stories.

### Message shape

```text
About.title
About.lead: string[]
About.panels.howIBuild.title | .blurb | .items[{ label, iconId }]
About.panels.cloudBackend.…
About.panels.frontend.…
About.panels.leadershipOps.…
```

Deprecate use of `About.paragraphs` and `About.panels.engineer|builder` once the new keys ship (remove in the About PR).

## Icon system

**Dependency:** `@icons-pack/react-simple-icons`.

**Module:** e.g. `app/components/icons/techIconMap.tsx` (or `.ts` + thin components).

- Map `iconId` → Simple Icon component **or** MUI icon component.
- `IconChip` / `IconLabel`: icon + visible text label; icons `aria-hidden`; color via `currentColor` / theme (no loud brand rainbow by default).
- Unknown `iconId` → render label only (never a broken glyph).
- Skills reuses the same map for chip labels that have a mark; labels without a mark stay text-only or get a generic MUI fallback where it helps.

## Skills / Projects / Personal / Contact (C scope)

| Section | In Track C | Out |
| --- | --- | --- |
| Skills | Spoken intros if needed; icons on tech chips | IA regroup |
| Projects landing | Spoken intro / light card copy | Detail README, scoped stacks, screenshots (Track B) |
| Personal | Spoken hobby paragraph | New socials |
| Contact | Spoken invite under Get in Touch | Contact API / form |

## Success criteria

- Jordy signs voice on each atomic PR (sounds spoken, not AI-brochure).
- About scans as four clear scopes with icon rows.
- Skills/About tech rows are not raw text-only walls where icons exist.
- EN+PT updated together per PR; facts unchanged.
- `npm run build`, locale, theme toggle, focus/a11y still good.

## Out of scope (C)

- Track A: section scroll transitions, locale transition motion, light-mode atmosphere boost.
- Track B: project detail README layout, stack-by-scope on detail pages, wiring screenshots.
- Invented content; contact backend.

## Related

- Blend craft: `2026-12-14-portfolio-blend-craft-design.md`
- Content freeze / living plan remain fact source of truth
