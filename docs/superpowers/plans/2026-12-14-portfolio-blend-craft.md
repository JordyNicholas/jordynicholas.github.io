# Portfolio blend craft Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship Marcos × Nadhir blend craft: Keynest type system, floating pill shell + full-bleed atmosphere, short editorial hero, visual project gallery + detail routes, scoped About + Get in Touch + large-name footer — without inventing facts or adding a contact API.

**Architecture:** Keep Next.js App Router + MUI + next-intl + Motion. Craft is composition + tokens + type + new project routes. Content stays in `messages/` + `app/data/`. Atmosphere lives on a full-bleed shell layer; `PageContainer` stops painting a lighter “column slab.”

**Tech Stack:** Next.js 16, MUI, Emotion, next-intl, Motion, `next/font/google` (Fraunces, IBM_Plex_Sans, IBM_Plex_Mono)

**Spec:** `docs/superpowers/specs/2026-12-14-portfolio-blend-craft-design.md`

## Global Constraints

- Primary: dark `#1E90FF`, light `#3D8FD9`; status amber/green unchanged
- Type: **Fraunces** display · **IBM Plex Sans** body/UI · **IBM Plex Mono** accents — replace Sora + Source Sans 3
- No contact-form / messaging API; Contact stays links / `mailto` / `wa.me`
- No fake product screenshots; abstract identity art when no real UI asset
- No purple glow, 3D avatar, invented factual copy
- Hero shorten: if EN/PT wording changes, propose before merge
- Atomic commits/PRs preferred (one track per PR when shipping remotely)
- Preserve EN/PT, skip link, focus rings, `prefers-reduced-motion`, CV downloads
- Verify with `npm run build` (no unit test suite in repo)

---

## File map

| Path | Responsibility |
| --- | --- |
| `theme/fonts.ts` | next/font loaders (server-only) |
| `theme/fontTokens.ts` | CSS var name constants |
| `theme/utils/typography.ts` | MUI typography mapping |
| `app/[locale]/layout.tsx` | Apply font variable classes on `<html>` |
| `app/globals.css` | Full-bleed atmosphere helpers + hide scrollbar |
| `app/components/layout/AppShell.tsx` | Floating pill nav |
| `app/components/layout/PageContainer.tsx` | Content width only (no column bg) |
| `app/components/layout/SiteFooter.tsx` | Large wordmark + columns + utilities |
| `app/components/sections/HeroSection.tsx` | Short editorial intro |
| `app/components/sections/ProjectsSection.tsx` | Visual gallery cards |
| `app/components/sections/ProjectVisual.tsx` | Abstract / screenshot face |
| `app/components/sections/AboutSection.tsx` | Scoped Engineer / Builder panels |
| `app/components/sections/ContactSection.tsx` | Get in Touch icon row |
| `app/[locale]/projects/[slug]/page.tsx` | Project detail route |
| `app/data/projects.ts` | Add `slug`, `visualKind` (and optional image path) |
| `messages/en.json`, `messages/pt.json` | Keys for hero shorten, About panels, Get in Touch, footer |
| `docs/reference/theming.md`, `stack.md`, `README.md` | Diátaxis sync |

---

### Task 1: Typography — Fraunces + IBM Plex

**Files:**
- Modify: `theme/fonts.ts`
- Modify: `theme/fontTokens.ts`
- Modify: `theme/utils/typography.ts`
- Modify: `app/[locale]/layout.tsx`
- Modify: `app/components/layout/AppShell.tsx` (fontVars refs)
- Modify: `app/components/sections/HeroSection.tsx` (fontVars refs)
- Modify: `docs/reference/theming.md`, `docs/reference/stack.md`, `README.md`

**Interfaces:**
- Consumes: none new
- Produces: `fontVars.fraunces`, `fontVars.plexSans`, `fontVars.plexMono`; exports `fraunces`, `ibmPlexSans`, `ibmPlexMono` from `theme/fonts.ts`

- [x] **Step 1: Replace font loaders**

```ts
// theme/fonts.ts
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";

export const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});
```

- [x] **Step 2: Update tokens + typography**

```ts
// theme/fontTokens.ts
export const fontVars = {
  fraunces: "--font-fraunces",
  plexSans: "--font-ibm-plex-sans",
  plexMono: "--font-ibm-plex-mono",
} as const;
```

```ts
// theme/utils/typography.ts
import { fontVars } from "../fontTokens";

const display = `var(${fontVars.fraunces}), "Times New Roman", serif`;
const body = `var(${fontVars.plexSans}), "Helvetica Neue", sans-serif`;

export const typography = {
  fontFamily: body,
  h1: { fontFamily: display },
  h2: { fontFamily: display },
  h3: { fontFamily: display },
  h4: { fontFamily: display },
  h5: { fontFamily: display },
  h6: { fontFamily: display },
  button: { fontFamily: body, textTransform: "none" as const },
};
```

- [x] **Step 3: Wire layout + call sites**

In `app/[locale]/layout.tsx`, import the three loaders and set:

```tsx
className={`${fraunces.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
```

Replace `fontVars.sora` → `fontVars.fraunces` in `AppShell.tsx` and `HeroSection.tsx`.

- [x] **Step 4: Docs + verify**

Update theming/stack/README font lines. Run `npm run build`. Expected: success; no references to Sora / Source Sans 3 in app/theme code.

- [ ] **Step 5: Commit** (when user asks, or as atomic PR track)

```
feat(theme): adopt Fraunces + IBM Plex type system
```

---

### Task 2: Shell & atmosphere

**Files:**
- Modify: `app/globals.css`
- Modify: `app/components/layout/PageContainer.tsx`
- Modify: `app/components/layout/AppShell.tsx`
- Modify: `app/[locale]/page.tsx` (optional atmosphere wrapper)
- Modify: `theme/ThemeRegistry.tsx` / `theme/index.ts` if body background conflicts with globals
- Modify: `docs/reference/theming.md`

**Interfaces:**
- Consumes: Task 1 `fontVars.fraunces`
- Produces: full-bleed canvas; visually hidden scrollbar; centered floating pill (desktop)

- [ ] **Step 1: Kill column slab + hide scrollbar**

Remove conflicting `body { background; font-family: Arial }` overrides that fight MUI. Add:

```css
/* Hide scrollbar, keep scroll */
html {
  scrollbar-width: none; /* Firefox */
}
html::-webkit-scrollbar {
  display: none; /* Chromium/WebKit */
}
```

Ensure page background is theme `background.default` edge-to-edge (CssBaseline). Do **not** put a second lighter bg on `PageContainer` / main.

- [ ] **Step 2: Atmosphere layer**

Add a fixed/absolute full-viewport decorative layer (soft dual primary radials + optional grain) behind content, `pointer-events: none`, `z-index` below shell. Prefer a small `Atmosphere.tsx` client or pure CSS on `body::before` so sections don’t each invent a bg.

- [ ] **Step 3: Pill nav polish**

Tighten desktop pill (smaller height, centered max-width, stronger glass). Brand uses Fraunces. Keep primary nav About / Projects / Contact + More. Mobile stays edge sticky.

- [ ] **Step 4: Build + commit**

```
feat(shell): full-bleed atmosphere and floating pill nav
```

---

### Task 3: Editorial hero

**Files:**
- Modify: `app/components/sections/HeroSection.tsx`
- Modify: `messages/en.json`, `messages/pt.json` (only if shorten needs new keys)
- Modify: `docs/reference/sections.md` if present

**Interfaces:**
- Consumes: Fraunces display; atmosphere from Task 2
- Produces: first-viewport short intro (2–4 sentences)

- [ ] **Step 1: Composition**

Full-bleed first viewport under pill (`min-height: calc(100svh - bar)`). Name Fraunces dominant; optional italic Fraunces role line; body Plex Sans. Remove chip cluster if still present. CTA hierarchy: View projects → CV → Contact.

- [ ] **Step 2: Copy gate**

If shortening monologue: draft EN/PT from locked keys; **do not merge wording changes without Jordy OK**. Layout/type-only changes can ship first with existing copy truncated via CSS/`line-clamp` only if still readable — prefer explicit shorter message keys after approval.

- [ ] **Step 3: Motion**

Keep stagger; never leave opacity 0 as sole initial paint. Honor reduced-motion.

- [ ] **Step 4: Build + commit**

```
feat(hero): editorial short intro composition
```

---

### Task 4: Projects gallery + detail routes + visuals

**Files:**
- Modify: `app/data/projects.ts`
- Create: `app/components/sections/ProjectVisual.tsx`
- Modify: `app/components/sections/ProjectsSection.tsx`
- Create: `app/[locale]/projects/[slug]/page.tsx`
- Create: `app/[locale]/projects/[slug]/not-found.tsx` (optional)
- Modify: `messages/en.json`, `messages/pt.json` (section supporting line if missing)
- Modify: `docs/reference/sections.md`

**Interfaces:**
- Consumes: `projects` list; locked Description→Bullets→Stack messages
- Produces: `Project.slug`, `Project.visualKind: "abstract-api" | "abstract-cli" | "abstract-vault" | "abstract-web" | "screenshot"`; detail route

- [ ] **Step 1: Data**

```ts
export type ProjectVisualKind =
  | "abstract-api"
  | "abstract-cli"
  | "abstract-vault"
  | "abstract-web"
  | "screenshot";

// on each Project:
slug: string; // same as id unless needed otherwise
visualKind: ProjectVisualKind;
imageSrc?: string; // only when screenshot exists
```

Map: Specwright → `abstract-cli`; TokenForge → `abstract-cli` (or screenshot later); Keynest → `abstract-vault`; Monokit API → `abstract-api`; Monokit Web → `abstract-web`.

- [ ] **Step 2: Landing gallery**

Cards: visual face + name + status pill only. Link to `/${locale}/projects/${slug}` via next-intl `Link`. Generous gap, rounded media. No description wall on card.

- [ ] **Step 3: `ProjectVisual`**

CSS/SVG abstract compositions per `visualKind` using theme primary + Plex Mono fragments. If `imageSrc`, render `next/image` instead.

- [ ] **Step 4: Detail page**

Server page: resolve slug → project or `notFound()`. Reuse AppShell + atmosphere. Show name, status, short description, stack, GitHub, then Description → Bullets → Stack from messages. Back link to `/#projects`.

- [ ] **Step 5: Build + commit**

```
feat(projects): visual gallery and detail routes
```

---

### Task 5: About panels + Get in Touch + footer

**Files:**
- Modify: `app/components/sections/AboutSection.tsx`
- Modify: `app/components/sections/ContactSection.tsx`
- Create: `app/components/layout/SiteFooter.tsx`
- Modify: `app/[locale]/page.tsx`
- Modify: `messages/en.json`, `messages/pt.json`
- Docs as needed

**Interfaces:**
- Consumes: locked About/Contact copy; contact URLs from `app/data/site.ts`
- Produces: two About panels; Get in Touch block; footer wordmark

- [ ] **Step 1: About**

Lead 1–2 paragraphs. Two panels: **Engineer** · **Builder & lead** — icons + title + blurb + chips/bullets from locked facts only. New message keys under `About.panels.*` packaged from existing About text (no new claims).

- [ ] **Step 2: Get in Touch**

Retitle Contact section; icon row LinkedIn / Email / WhatsApp / GitHub / CV. No form submit.

- [ ] **Step 3: Footer**

Large Fraunces “Jordy Nicholas”; columns for anchors / contact / icons; quiet locale + theme + back-to-top. Render outside `PageContainer` or full-bleed within main end.

- [ ] **Step 4: Build + commit**

```
feat(about-footer): scoped About, Get in Touch, wordmark footer
```

---

### Task 6: Visual verify

- [ ] `npm run build`
- [ ] Smoke `/en` and `/pt` at ~375px and desktop: pill, hero type, project → detail → back, About panels, footer, theme toggle, CV, locale
- [ ] Confirm no Sora/Source Sans leftovers; scrollbar hidden but scroll works
- [ ] User reviews preview/live

---

## Spec coverage (self-review)

| Spec track | Task |
| --- | --- |
| Typography Keynest pairing | Task 1 |
| Shell & atmosphere | Task 2 |
| Hero short intro | Task 3 |
| Projects gallery + detail + abstract/real | Task 4 |
| About + Get in Touch + footer | Task 5 |
| Success criteria / EN-PT-a11y | Task 6 + constraints |

No placeholders. No contact API. Hero copy shorten gated in Task 3.
