# Track B — Project detail (README-style + scoped stacks)

## Goal

Project detail pages read like a clear personal README: overview, what’s inside, stack classified by scope with icons — facts only from each public repo.

## Locks

- Stack scopes derived from GitHub READMEs / known repo layout — **no invented tech**
- Reuse `IconChip` + `techIconMap` from Track C
- Screenshots: optional via existing `visualKind: "screenshot"` + `public/projects/{slug}.*`
- Spoken voice already in messages from Track C; structure the page, don’t invent new product claims
- Out: Track A motion / light atmosphere

## Page layout (`/[locale]/projects/[slug]`)

1. Back to projects  
2. Visual (screenshot or abstract)  
3. Title + status  
4. Overview (existing description)  
5. What’s in it (existing bullets)  
6. **Stack by scope** — labeled groups with IconChips  
7. GitHub link  

## Data

Replace flat `stack: string[]` with:

```ts
stackGroups: { id: string; labelKey?: string; label: string; items: { label: string; iconId?: string }[] }[]
```

Keep a flat `stack` derived list optional for backward compat, or drop flat list once UI uses groups only.

Scope labels (per project, only groups that apply): e.g. Backend · Frontend · Data · Infra / DevOps · AI / agents · Tooling.

## Success

- Keynest shows Java/Spring vs Angular clearly separated  
- Specwright / TokenForge / Monokit scopes match READMEs  
- Build green; EN/PT group titles in messages  
