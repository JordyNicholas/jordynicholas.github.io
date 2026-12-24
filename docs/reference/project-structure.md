# Project structure

Recommended Next.js App Router folders for this portfolio. Frontend-only for v1 (no required API routes).

## Folder tree

```text
app/
  [locale]/                 # next-intl locale segment
    layout.tsx
    page.tsx                  # composes section components
  components/                 # colocated UI (layout, sections, ui)
  data/                       # nav and other structured data
  globals.css
theme/
  fontTokens.ts               # CSS variable name constants (shared)
  fonts.ts                    # next/font loaders (Server Components only)
  ThemeRegistry.tsx           # ThemeProvider + CssBaseline (client)
  index.ts                    # createTheme dark + light
  utils/                      # tokens, typography, theme.d.ts
messages/                     # next-intl message catalogs
  en.json
  pt.json
lib/                          # i18n setup, pure helpers (no UI)
public/
  cv/                         # static CV PDFs
docs/                         # Diátaxis documentation
```

## Where things go

| Concern | Folder | Notes |
| --- | --- | --- |
| Routes, root providers | `app/` | Keep `page.tsx` thin |
| React UI | `app/components/` | Layout vs sections vs small `ui/` |
| Theme & fonts | `theme/` | Font loaders stay off the client import path |
| Translated UI copy | `messages/` | next-intl catalogs |
| Shared structured data | `app/data/` | Nav, `site.ts`, experience, education, projects, skills |
| Config & helpers | `lib/` | e.g. next-intl config |
| Static assets | `public/` | PDFs, images, favicon |

## Data and messages

Link rows in `data/` to message keys by **`id`**.

| In `data/` | In `messages/` |
| --- | --- |
| GitHub URL, status, dates, stack tags | Titles, descriptions, bullets, button labels |
| Contact URLs, CV file paths | Link labels, section headings |

### Project type

```ts
export type ProjectStatus = "ongoing" | "complete" | "merged";
export type ProjectKind = "owned" | "contribution";

export type Project = {
  id: string;
  kind: ProjectKind;
  status: ProjectStatus; // set in data; do not infer from GitHub
  github?: string; // omit for private repos
  links?: { href: string; labelKey: string }[];
  owner?: { name: string; linkedIn: string }; // contributions only
  stackGroups: StackGroup[];
};
```

Gallery order lives in `projects.ts`: owned work first, then contributions. Private repos keep a detail page and omit the GitHub link. Contribution pages credit the upstream owner and keep Jordy’s work in a separate “My contribution” section.

### Site links

Put LinkedIn, `mailto:`, WhatsApp (`wa.me/…`), GitHub, and CV paths in `data/site.ts`. Put visible labels in `messages/`.

## Import guidelines

- `data/` and `lib/` do not import React or MUI.
- Components may import `data/*` and use next-intl; avoid hardcoded EN/PT strings (message keys or stubs are fine until copy is loaded).
- Section components do not import each other; the page composes them.

## Related

- [Why `data/` and `messages/`](../explanation/content-boundaries.md)
- [Stack](stack.md)
- [Getting started](../tutorials/getting-started.md)
