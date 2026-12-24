# Landing sections

How home-page sections are composed and what each owns.

## Lead

`app/[locale]/page.tsx` composes section components inside `PageContainer`. Each real section owns its `id` (nav hash target) and pulls copy from `messages/` + `app/data/` as needed.

Desktop app bar highlights About · Projects · Contact; Projects and More open on hover or focus and list project pages / secondary sections. The mobile drawer lists the same project names under Projects. Prefer `SectionFrame` for shared section rhythm.

## Sections

| Section | Component | `id` | Notes |
| --- | --- | --- | --- |
| Hero | `HeroSection` | `hero` | Name dominant; CTAs → `#projects`, CV download, `#contact`. Not in app-bar nav. |
| About | `AboutSection` | `about` | Spoken-monologue paragraphs; comfortable measure (`~40em`). |
| Experience | `ExperienceSection` | `experience` | Six outlined cards; Description → Bullets from `experience.ts` + messages. |
| Education | `EducationSection` | `education` | Four entries (PUC, UNISAL, Bayswater, ETEC) with optional focus/highlights. |
| Skills | `SkillsSection` | `skills` | Five groups with subgroup chip walls from `skills.ts`. Recent GitHub work adds SvelteKit/Tauri/Bun, Rust, Drizzle/SQLite, and BYO LLM providers. |
| Projects | `ProjectsSection` | `projects` | Two galleries: projects Jordy owns, then open-source contributions. Owned detail: Overview → Features → Stack → Status → Roadmap. Contribution detail: Overview (with owner credit) → What it does → Stack → My contribution → Status. GitHub omitted when the repo is private. |
| Personal | `PersonalSection` | `personal` | Hobbies paragraph + Retrogaming / Fighting games / Anime labels. |
| Contact | `ContactSection` | `contact` | LinkedIn, Email, WhatsApp, GitHub, CV — no Instagram. |

## Related

- [Content boundaries](../explanation/content-boundaries.md)
- [i18n](i18n.md)
- [Project structure](project-structure.md)
