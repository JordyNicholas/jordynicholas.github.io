# Jordy Nicholas — Portfolio

Bilingual (EN/PT) software-engineer portfolio built with Next.js and MUI.

**Live:** [https://jordynicholas-github-io.vercel.app](https://jordynicholas-github-io.vercel.app)

Delivery: [Portfolio v1 Delivery](https://github.com/users/JordyNicholas/projects/7).

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Tutorial: [docs/tutorials/getting-started.md](docs/tutorials/getting-started.md).

## Stack

Next.js · TypeScript · MUI · next-intl · Motion · Fraunces + IBM Plex Sans/Mono (`next/font`)

Reference: [docs/reference/stack.md](docs/reference/stack.md) · folders: [docs/reference/project-structure.md](docs/reference/project-structure.md).

## Deploy (Vercel)

Production is on Vercel (GitHub repo connected). Pushes to `main` redeploy automatically once the project is linked.

Manual production deploy from a linked checkout:

```bash
npx vercel --prod
```

Set `NEXT_PUBLIC_SITE_URL` in the Vercel project (Production) to the canonical public URL so Open Graph / canonical links stay absolute.

## Documentation

Docs use [Diátaxis](https://diataxis.fr/) (tutorials, how-to, reference, explanation). Index and formatting rules: [docs/README.md](docs/README.md).
