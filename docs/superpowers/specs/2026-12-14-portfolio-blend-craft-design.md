# Portfolio blend craft — Marcos × Nadhir (design)

## Goal

Move the live site from “MUI SaaS / column slab” toward a **personal portfolio**: Marcos’s chrome, projects, About structure, footer, and type energy; Nadhir’s short intro and cohesive atmosphere — still Next.js + MUI, **locked content**, FE-only.

## Direction (locked)

| Source | Take |
| --- | --- |
| **Marcos** | Floating pill nav; visual project boxes + detail pages; scoped About + icons; Get in Touch + large-name footer; hide scrollbar; serif display craft |
| **Nadhir** | Short hero intro; cohesive color atmosphere end-to-end; contact presence |
| **Ours** | Primary blue family (`#1E90FF` / `#3D8FD9`); status amber/green; EN/PT; AmplifyIT CVs; no invented facts |

**Supersedes** (where they conflict): `2026-12-14-visual-polish-design.md`, `2026-12-14-portfolio-craft-anti-saas.md` — those remain historical; **this file is the craft source of truth**.

## Typography (locked — Keynest pairing)

| Role | Face | Usage |
| --- | --- | --- |
| **Display / brand** | **Fraunces** | Name, section titles (My Work / About / Get in Touch), large footer wordmark, optional italic role line |
| **UI / body** | **IBM Plex Sans** | Nav, body, buttons, chips, forms |
| **Mono accents** | **IBM Plex Mono** | Abstract project art, code-ish fragments, stack accents (sparingly) |

**Replace** Sora + Source Sans 3 site-wide via `theme/fonts.ts` + `fontTokens.ts` + `typography.ts` (same next/font → CSS var pattern; loaders only from Server Components).

**Weights:** Fraunces 600–700 for display; Plex Sans 400/500/600; Mono 400.

## Scope

**In**

1. Shell & atmosphere (pill bar, full-bleed canvas, hide scrollbar, color tokens, motion)
2. Editorial hero (short intro)
3. Projects gallery + `/[locale]/projects/[slug]` + abstract/real visuals
4. About panels + Get in Touch + large-name footer
5. Type system swap (Fraunces / IBM Plex Sans / Mono)

**Out**

- Contact-form / messaging **API**
- Invented screenshots or fake product UI
- Purple glow, 3D avatar
- Content rewrite beyond hero shorten + About panel packaging of **existing** locked copy
- Blog/CMS

## Track 1 — Shell & atmosphere

**Background**

- True **full-bleed** page canvas (kill lighter content-column slab).
- Soft dual radials in the blue family + subtle noise/grain or faint grid; atmosphere continues through sections.

**Nav**

- Desktop: smaller **centered floating glass pill** — brand left · About / Projects / Contact (+ More for Experience / Education / Skills / Personal if needed) · CV as light control · theme icon.
- Locale compact (`EN | PT`); move to footer utilities if the pill overcrowds.
- Mobile: edge-sticky / drawer equivalent; same destinations.

**Scrollbar**

- Hide default scrollbar visually; wheel / trackpad / keyboard scroll unchanged; keep focus and skip-link behavior.

**Motion**

- Soft bar entrance; discrete section reveal; honor `prefers-reduced-motion`.

**Color**

- Document tokens (primary, surfaces, status) used consistently so the site feels one system.

## Track 2 — Hero

- Full-bleed first viewport under the pill (no inset panel / side columns).
- **Fraunces** for name (+ optional italic craft/role line); **Plex Sans** for supporting sentences.
- **Short intro** on first screen: **2–4 sentences** max. Full how-I-build monologue lives in About. Shortened EN/PT derived from locked copy — **propose for OK before merge** if wording changes.
- CTAs: primary **View projects** · secondary **CV** · **Contact** (text/ghost). No chip cluster, avatar, or purple.
- Optional: one very faint decorative monogram/mark behind title — tasteful, not busy.

## Track 3 — Projects (landing + detail)

**Landing (`#projects`)**

- Fraunces section title + short supporting line.
- **Visual cards** in a gallery grid (rounded, generous gap) — **no long description on the card**.
- Card face: visual + name (+ status pill). Click → detail route.
- Visuals:
  - **Has UI** → real screenshot when supplied
  - **No UI** → abstract identity art (honest: API diagram / terminal / vault motif — never fake chrome)
- **Monokit:** two cards (API abstract + Web UI/abstract).

**Detail (`/[locale]/projects/[slug]`)**

- Hero: name, status, short description, stack, GitHub.
- Body: locked **Description → Bullets → Stack**.
- Optional next-project / back to Projects.
- Same chrome, atmosphere, type, color as landing.

**Abstract art direction (when no screenshot)**

| Type | Treatment |
| --- | --- |
| API / backend | Modules, OpenAPI glyph, typed routes |
| CLI / tooling | Terminal / spec-document composition, mono fragments |
| Library / crypto | Geometric seal/vault motif |
| Has UI | Real screenshot only |

## Track 4 — About + Contact / Footer

**About**

- Fraunces section title; 1–2 lead paragraphs from locked About.
- **Two scoped panels with icons** (Marcos structure, your truth):
  - **Engineer** — cloud-native / serverless / fullstack (from locked copy)
  - **Builder & lead** — Maxion ops/leadership / cross-functional delivery (from locked copy)
- Each: icon + title + short blurb + bullets/chips. No fake “Designer” identity.

**Get in Touch**

- Strong title + short invite.
- Icon row: LinkedIn · Email · WhatsApp · GitHub · CV.
- FE-only: real links / `mailto` / `wa.me` — no fake Send.

**Footer**

- Large **Jordy Nicholas** Fraunces wordmark.
- Compact columns: anchors · contact · icons.
- Quiet utilities: locale · theme · back-to-top.
- Full-bleed atmosphere; no raw side columns.

## Implementation shape

Atomic PRs preferred, in order:

1. **Typography** — Fraunces / Plex Sans / Mono wired through theme  
2. **Shell & atmosphere**  
3. **Hero** (short copy OK gate if text changes)  
4. **Projects gallery + detail routes + visual system**  
5. **About panels + Get in Touch + footer**

Still MUI components + Emotion/`sx`; craft is composition + tokens + type, not a framework swap.

## Success criteria

- First viewport reads as one editorial composition; brand (name) is the hero-level signal.
- No “raw HTML column” background.
- Projects scan as a visual gallery; depth lives on detail pages.
- About reads as scoped panels, not one undifferentiated wall.
- Footer wordmark + Get in Touch match the Marcos/Nadhir presence bar.
- Type pairing matches Keynest intent (serif display + calm sans body).
- EN/PT, a11y focus, reduced-motion, CV/contact links still work.
- User visual check on preview/live.

## Related

- Content / facts: living plan + frozen messages  
- Prior polish notes: `2026-12-14-visual-polish-design.md`, `2026-12-14-portfolio-craft-anti-saas.md`  
- Refs: [marcosc.dev](https://marcosc.dev), [nadhir.dev](https://nadhir.dev), [keynest-test](https://keynest-test.vercel.app/) (type only)
