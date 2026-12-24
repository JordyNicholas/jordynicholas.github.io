export type ProjectStatus = "ongoing" | "complete" | "merged";

export type ProjectKind = "owned" | "contribution";

export type ProjectOwner = {
  name: string;
  linkedIn: string;
};

export type ProjectVisualKind =
  | "abstract-api"
  | "abstract-cli"
  | "abstract-vault"
  | "abstract-web"
  | "abstract-studio"
  | "abstract-docs"
  | "abstract-field"
  | "screenshot";

export type StackScopeId =
  | "backend"
  | "frontend"
  | "data"
  | "infra"
  | "ai"
  | "tooling"
  | "extension"
  | "crypto"
  | "testing"
  | "desktop";

export type StackItem = {
  label: string;
  iconId?: string;
};

export type StackGroup = {
  scope: StackScopeId;
  items: readonly StackItem[];
};

export type ProjectLink = {
  href: string;
  labelKey: "github" | "liveDemo" | "upstream" | "mergedPr";
};

export type Project = {
  id: string;
  /** URL segment under `/[locale]/projects/[slug]`. */
  slug: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** Public source URL. Omit for private repos. */
  github?: string;
  /** Extra public links (live demo, upstream, merged PR). */
  links?: readonly ProjectLink[];
  /** Upstream creator — contributions only. */
  owner?: ProjectOwner;
  /** Scoped stack from each repo README — no invented tech. */
  stackGroups: readonly StackGroup[];
  visualKind: ProjectVisualKind;
  /** Public path under `/public` when `visualKind` is `screenshot`. */
  imageSrc?: string;
  /** Prefix for next-intl keys, e.g. `Projects.items.keynest`. */
  messageKey: `Projects.items.${string}`;
};

/**
 * Showcase order: owned work first, then open-source contributions.
 * Owned: Keynest → Intro → Randi → Dupin → TokenForge → Flux →
 * Monokit API → Monokit Web. Contribution: Fission.
 */
export const projects: readonly Project[] = [
  {
    id: "keynest",
    slug: "keynest",
    kind: "owned",
    status: "ongoing",
    github: "https://github.com/JordyNicholas/Keynest",
    links: [
      { href: "https://keynest-manager.vercel.app", labelKey: "liveDemo" },
    ],
    messageKey: "Projects.items.keynest",
    visualKind: "abstract-vault",
    stackGroups: [
      {
        scope: "backend",
        items: [
          { label: "Java 21", iconId: "java" },
          { label: "Spring Boot 4", iconId: "spring" },
          { label: "Maven", iconId: "maven" },
        ],
      },
      {
        scope: "frontend",
        items: [
          { label: "Angular 22", iconId: "angular" },
          { label: "Angular Material" },
        ],
      },
      {
        scope: "data",
        items: [{ label: "PostgreSQL 16", iconId: "postgresql" }],
      },
      {
        scope: "infra",
        items: [{ label: "Docker", iconId: "docker" }],
      },
      {
        scope: "crypto",
        items: [
          { label: "Argon2id" },
          { label: "AES-256-GCM" },
          { label: "WebAuthn" },
        ],
      },
    ],
  },
  {
    id: "intro",
    slug: "intro",
    kind: "owned",
    status: "ongoing",
    github: "https://github.com/JordyNicholas/Intro",
    messageKey: "Projects.items.intro",
    visualKind: "abstract-studio",
    stackGroups: [
      {
        scope: "frontend",
        items: [
          { label: "SvelteKit", iconId: "svelte" },
          { label: "TypeScript", iconId: "typescript" },
          { label: "UnoCSS" },
          { label: "TipTap" },
          { label: "Valibot" },
        ],
      },
      {
        scope: "desktop",
        items: [{ label: "Tauri 2", iconId: "tauri" }],
      },
      {
        scope: "tooling",
        items: [
          { label: "Bun", iconId: "bun" },
          { label: "Vitest", iconId: "vitest" },
          { label: "Playwright" },
        ],
      },
      {
        scope: "data",
        items: [{ label: "Drizzle" }, { label: "libSQL / Turso" }],
      },
      {
        scope: "ai",
        items: [
          { label: "Gemini (BYOK)", iconId: "gemini" },
          { label: "OpenAI (BYOK)" },
          { label: "OpenRouter" },
          { label: "Ollama", iconId: "ollama" },
          { label: "Provider CLI (desktop)" },
        ],
      },
    ],
  },
  {
    id: "randi",
    slug: "randi",
    kind: "owned",
    status: "ongoing",
    github: "https://github.com/JordyNicholas/Randi",
    messageKey: "Projects.items.randi",
    visualKind: "abstract-cli",
    stackGroups: [
      {
        scope: "backend",
        items: [
          { label: "Python 3.13", iconId: "python" },
          { label: "Pydantic v2" },
          { label: "uv" },
        ],
      },
      {
        scope: "testing",
        items: [
          { label: "pytest", iconId: "pytest" },
          { label: "Hypothesis" },
          { label: "pytest-bdd" },
        ],
      },
      {
        scope: "tooling",
        items: [
          { label: "Ruff" },
          { label: "Pyright" },
          { label: "SQLite" },
        ],
      },
      {
        scope: "ai",
        items: [
          { label: "MCP stdio / loopback HTTP" },
          { label: "DeepEval (optional)" },
        ],
      },
      {
        scope: "infra",
        items: [{ label: "GitHub Action" }],
      },
    ],
  },
  {
    id: "dupin",
    slug: "dupin",
    kind: "owned",
    status: "ongoing",
    messageKey: "Projects.items.dupin",
    visualKind: "abstract-docs",
    stackGroups: [
      {
        scope: "backend",
        items: [
          { label: "Python 3.13", iconId: "python" },
          { label: "FastAPI", iconId: "fastapi" },
          { label: "Pydantic v2" },
          { label: "uv" },
        ],
      },
      {
        scope: "tooling",
        items: [
          { label: "pdfplumber" },
          { label: "pypdfium2" },
          { label: "Tesseract (por)" },
        ],
      },
      {
        scope: "ai",
        items: [
          { label: "LiteLLM (BYO, optional)" },
          { label: "MCP stdio" },
        ],
      },
      {
        scope: "testing",
        items: [
          { label: "pytest", iconId: "pytest" },
          { label: "Pyright" },
          { label: "Ruff" },
        ],
      },
    ],
  },
  {
    id: "tokenforge",
    slug: "tokenforge",
    kind: "owned",
    status: "complete",
    github: "https://github.com/JordyNicholas/TokenForge",
    messageKey: "Projects.items.tokenforge",
    visualKind: "abstract-cli",
    stackGroups: [
      {
        scope: "tooling",
        items: [
          { label: "TypeScript 5.9", iconId: "typescript" },
          { label: "Node.js 22", iconId: "nodejs" },
          { label: "Vitest", iconId: "vitest" },
          { label: "Cypress", iconId: "cypress" },
        ],
      },
      {
        scope: "frontend",
        items: [
          { label: "React 19", iconId: "react" },
          { label: "Vite 7", iconId: "vite" },
          { label: "MUI 9", iconId: "mui" },
        ],
      },
      {
        scope: "extension",
        items: [{ label: "VS Code Extension API" }],
      },
      {
        scope: "ai",
        items: [
          { label: "MCP stdio" },
          { label: "Ollama (optional)", iconId: "ollama" },
        ],
      },
    ],
  },
  {
    id: "flux",
    slug: "flux",
    kind: "owned",
    status: "ongoing",
    messageKey: "Projects.items.flux",
    visualKind: "abstract-field",
    stackGroups: [
      {
        scope: "backend",
        items: [
          { label: "TypeScript", iconId: "typescript" },
          { label: "Node.js 22", iconId: "nodejs" },
          { label: "Fastify 5", iconId: "fastify" },
          { label: "Zod 4", iconId: "zod" },
        ],
      },
      {
        scope: "frontend",
        items: [
          { label: "Next.js 16", iconId: "nextjs" },
          { label: "React 19", iconId: "react" },
          { label: "Tailwind CSS 4", iconId: "tailwind" },
        ],
      },
      {
        scope: "data",
        items: [
          { label: "Prisma 7", iconId: "prisma" },
          { label: "PostgreSQL 15", iconId: "postgresql" },
        ],
      },
      {
        scope: "infra",
        items: [{ label: "Docker", iconId: "docker" }],
      },
      {
        scope: "testing",
        items: [
          { label: "Vitest", iconId: "vitest" },
          { label: "Playwright" },
        ],
      },
    ],
  },
  {
    id: "monokit-api",
    slug: "monokit-api",
    kind: "owned",
    status: "complete",
    github: "https://github.com/JordyNicholas/Monokit-API",
    messageKey: "Projects.items.monokitApi",
    visualKind: "abstract-api",
    stackGroups: [
      {
        scope: "backend",
        items: [
          { label: "TypeScript 7", iconId: "typescript" },
          { label: "Node.js 22", iconId: "nodejs" },
          { label: "Fastify 5", iconId: "fastify" },
          { label: "Zod 4", iconId: "zod" },
          { label: "Clean Architecture", iconId: "cleanArchitecture" },
        ],
      },
      {
        scope: "data",
        items: [
          { label: "Prisma 7", iconId: "prisma" },
          { label: "PostgreSQL 15", iconId: "postgresql" },
          { label: "Redis 7", iconId: "redis" },
          { label: "BullMQ" },
        ],
      },
      {
        scope: "infra",
        items: [
          { label: "Docker", iconId: "docker" },
          { label: "OpenAPI", iconId: "openapi" },
        ],
      },
      {
        scope: "testing",
        items: [{ label: "Vitest", iconId: "vitest" }],
      },
    ],
  },
  {
    id: "monokit-web",
    slug: "monokit-web",
    kind: "owned",
    status: "complete",
    github: "https://github.com/JordyNicholas/Monokit-Web",
    messageKey: "Projects.items.monokitWeb",
    visualKind: "abstract-web",
    stackGroups: [
      {
        scope: "frontend",
        items: [
          { label: "Next.js 16", iconId: "nextjs" },
          { label: "React", iconId: "react" },
          { label: "TypeScript", iconId: "typescript" },
        ],
      },
      {
        scope: "tooling",
        items: [
          { label: "openapi-typescript", iconId: "openapi" },
          { label: "Vitest", iconId: "vitest" },
        ],
      },
    ],
  },
  {
    id: "fission",
    slug: "fission",
    kind: "contribution",
    status: "merged",
    owner: {
      name: "Sung Joo Kim",
      linkedIn: "https://www.linkedin.com/in/sjkim1127/",
    },
    links: [
      {
        href: "https://github.com/fission-systems/Fission",
        labelKey: "upstream",
      },
      {
        href: "https://github.com/fission-systems/Fission/pull/2469",
        labelKey: "mergedPr",
      },
    ],
    messageKey: "Projects.items.fission",
    visualKind: "abstract-cli",
    stackGroups: [
      {
        scope: "backend",
        items: [{ label: "Rust", iconId: "rust" }],
      },
      {
        scope: "tooling",
        items: [
          { label: "fission_cli" },
          { label: "JSON contract" },
        ],
      },
      {
        scope: "ai",
        items: [{ label: "MCP server" }],
      },
    ],
  },
] as const;

export type ProjectId = (typeof projects)[number]["id"];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function ownedProjects(): readonly Project[] {
  return projects.filter((project) => project.kind === "owned");
}

export function contributionProjects(): readonly Project[] {
  return projects.filter((project) => project.kind === "contribution");
}

/** Flat labels for any caller that still wants a simple list. */
export function flatStackLabels(project: Project): string[] {
  return project.stackGroups.flatMap((group) =>
    group.items.map((item) => item.label),
  );
}

/** Convention path under `public/projects/` once a real print is dropped in. */
export function projectScreenshotPath(
  slug: string,
  ext: "png" | "webp" | "jpg" = "png",
): string {
  return `/projects/${slug}.${ext}`;
}
