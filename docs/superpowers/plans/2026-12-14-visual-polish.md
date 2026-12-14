# Visual polish v1.1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Elevate landing craft (app bar, hero, projects, section rhythm) within MUI to approach marcosc/nadhir presence without new routes.

**Architecture:** Token + layout polish on existing section/layout components; optional small shared `Section` wrapper for rhythm; nav data split into primary vs overflow.

**Tech Stack:** Next.js App Router, MUI, next-intl, Motion (existing)

**Spec:** `docs/superpowers/specs/2026-12-14-visual-polish-design.md`

## Global Constraints

- Primary colors unchanged: dark `#1E90FF`, light `#3D8FD9`
- No project detail routes; no floating pill nav; no purple glow; no avatar/3D
- No invented factual copy; Projects intro line must be generic/supporting only
- Atomic PRs preferred (one concern per PR); document Diátaxis updates with each
- Preserve EN/PT, skip link, focus rings, reduced-motion, CV/contact behavior

---

## Task 1: Theme surfaces + section rhythm primitive

**Files:** `theme/index.ts`, `theme/utils/tokens.ts` (if needed), `app/components/sections/SectionFrame.tsx` (new), `docs/reference/theming.md`

- [ ] Tune dark/light `background` / `paper` / divider toward locked plan surfaces where current greys feel flat
- [ ] Add `SectionFrame` (`id`, `title`, optional `intro`, children) with shared `py` / `h2` / measure
- [ ] Build + commit

## Task 2: App bar hierarchy

**Files:** `app/data/nav.ts`, `app/components/layout/AppShell.tsx`, `DesktopNav.tsx`, `MobileNav.tsx`, `messages/en.json`, `messages/pt.json`, `docs/reference/sections.md`

- [ ] Split `navItems` into `primaryNavItems` + `moreNavItems`
- [ ] Translucent sticky AppBar; CV emphasis; More menu desktop; drawer lists all
- [ ] Build + commit

## Task 3: Hero first-viewport craft

**Files:** `app/components/sections/HeroSection.tsx`, `docs/reference/sections.md`

- [ ] `min-height` first viewport, stronger type scale, quieter chips, atmosphere
- [ ] Guard motion so content isn’t blank on first paint / reduced-motion
- [ ] Build + commit

## Task 4: Projects showcase + adopt SectionFrame where natural

**Files:** `ProjectsSection.tsx`, `ProjectStatusPill.tsx`, `ExperienceSection.tsx`, `EducationSection.tsx`, other sections as needed for rhythm, `messages/*`, docs

- [ ] Projects intro keys EN/PT; card surface language; grid polish
- [ ] Align Experience/Education (and optionally others) to `SectionFrame` + shared card sx
- [ ] Build + commit

## Task 5: Visual verify + deploy note

- [ ] `npm run build`; smoke `/en` `/pt` at 375 and desktop
- [ ] Deploy or rely on Vercel `main` deploy; user reviews live look
