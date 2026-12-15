# Track C — Voice, About panels, icons Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Full-site spoken EN/PT rewrite, four About panels with icon rows, and shared tech/practice icons on Skills — atomic PRs with Jordy’s voice OK before each merge.

**Architecture:** Copy lives in `messages/en.json` + `messages/pt.json`. About UI gains a lead + 4-panel grid. Icons resolve through one `techIconMap` + `IconChip` used by About and Skills. No Track A/B work here.

**Tech Stack:** Next.js, MUI, next-intl, `@icons-pack/react-simple-icons`, existing Motion (unchanged)

**Spec:** `docs/superpowers/specs/2026-12-15-track-c-voice-about-icons-design.md`

## Global Constraints

- Rephrase frozen facts only — no new employers, metrics, projects, or tools
- Spoken voice: first person, contractions, no brochure filler; PT-BR natural
- Icons: Simple Icons for tech brands; MUI for practices; unknown id → label only
- Atomic PRs in order below; **Jordy OKs copy before merge** on each
- Out: scroll/locale motion, light atmosphere (A); project detail README / scoped stacks (B)

---

## File map

| Path | Role |
| --- | --- |
| `messages/en.json`, `messages/pt.json` | All spoken copy |
| `app/components/icons/techIconMap.tsx` | iconId → Simple Icon \| MUI |
| `app/components/icons/IconChip.tsx` | icon + label chip |
| `app/components/sections/AboutSection.tsx` | Lead + 4 panels |
| `app/components/sections/SkillsSection.tsx` | Use IconChip where mapped |
| Other section components | Only if message key paths change |

---

### Task 1: Hero spoken voice

**Files:** `messages/en.json`, `messages/pt.json` (Hero.headline; title only if needed)

- [ ] Rewrite `Hero.headline` EN+PT to tighter spoken lines (same facts: break-first, TS/Node, React/Next, AWS Serverless, recoverable failure)
- [ ] Paste draft in PR body for Jordy OK
- [ ] Commit / PR: `content(hero): spoken voice pass`

**Draft intent (EN):** Keep the “start with what breaks” beat; shorter, more direct; drop any brochure cadence.

---

### Task 2: Icon foundation + About UI + About copy

**Files:** add icon modules; `AboutSection.tsx`; messages About keys; `package.json` (+ lock)

- [ ] `npm add @icons-pack/react-simple-icons`
- [ ] Add `techIconMap` + `IconChip`
- [ ] Replace About with `lead[]` + panels `howIBuild` | `cloudBackend` | `frontend` | `leadershipOps` each with `items[{label,iconId}]`
- [ ] Remove old `paragraphs` / engineer|builder panel keys
- [ ] Spoken EN+PT for lead + panel titles/blurbs/items (facts from old About only)
- [ ] PR after Jordy OK: `feat(about): scoped panels with icons and spoken copy`

---

### Task 3: Experience + Education voice

**Files:** messages Experience + Education only

- [ ] Spoken rewrite descriptions/bullets EN+PT
- [ ] PR: `content(experience): spoken voice pass`

---

### Task 4: Skills icons + intro voice

**Files:** `SkillsSection.tsx`, messages Skills, reuse `IconChip` / map

- [ ] Map known tech labels to iconIds; soft groups → MUI where useful
- [ ] Spoken trim on Skills.intro / group titles if brochure-y
- [ ] PR: `feat(skills): tech icons and spoken intros`

---

### Task 5: Projects landing voice

**Files:** messages Projects (intro + item descriptions only — not full detail redesign)

- [ ] Spoken landing intro + descriptions EN+PT
- [ ] PR: `content(projects): spoken landing copy`  
- [ ] Leave detail page structure for Track B

---

### Task 6: Personal + Contact voice

**Files:** messages Personal + Contact.invite

- [ ] Spoken Personal + Get in Touch invite EN+PT
- [ ] PR: `content(personal-contact): spoken voice pass`

---

## Spec coverage

| Spec item | Task |
| --- | --- |
| Hero voice | 1 |
| About 4 panels + icons + copy | 2 |
| Experience/Education voice | 3 |
| Skills icons + voice | 4 |
| Projects landing voice | 5 |
| Personal/Contact voice | 6 |
| Tracks A/B | Explicitly out |
