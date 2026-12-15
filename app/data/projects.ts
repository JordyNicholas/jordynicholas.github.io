export type ProjectStatus = "ongoing" | "complete";

export type ProjectVisualKind =
  | "abstract-api"
  | "abstract-cli"
  | "abstract-vault"
  | "abstract-web"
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
  | "testing";

export type StackItem = {
  label: string;
  iconId?: string;
};

export type StackGroup = {
  scope: StackScopeId;
  items: readonly StackItem[];
};

export type Project = {
  id: string;
  /** URL segment under `/[locale]/projects/[slug]`. */
  slug: string;
  status: ProjectStatus;
  github: string;
  /** Scoped stack from each repo README — no invented tech. */
  stackGroups: readonly StackGroup[];
  family?: "monokit";
  visualKind: ProjectVisualKind;
  /** Public path under `/public` when `visualKind` is `screenshot`. */
  imageSrc?: string;
  /** Prefix for next-intl keys, e.g. `Projects.items.specwright`. */
  messageKey: `Projects.items.${string}`;
};

export const projects: readonly Project[] = [
  {
    id: "specwright",
    slug: "specwright",
    status: "ongoing",
    github: "https://github.com/JordyNicholas/Specwright",
    messageKey: "Projects.items.specwright",
    visualKind: "abstract-cli",
    stackGroups: [
      {
        scope: "backend",
        items: [
          { label: "Python", iconId: "python" },
          { label: "FastAPI", iconId: "fastapi" },
          { label: "Pydantic" },
          { label: "uv" },
          { label: "pytest" },
          { label: "Ruff" },
          { label: "mypy" },
        ],
      },
      {
        scope: "ai",
        items: [
          { label: "LangGraph", iconId: "langgraph" },
          { label: "LangChain", iconId: "langchain" },
          { label: "CrewAI" },
          { label: "RAG" },
        ],
      },
      {
        scope: "frontend",
        items: [{ label: "React (roadmap)", iconId: "react" }],
      },
    ],
  },
  {
    id: "tokenforge",
    slug: "tokenforge",
    status: "complete",
    github: "https://github.com/JordyNicholas/TokenForge",
    messageKey: "Projects.items.tokenforge",
    visualKind: "abstract-cli",
    stackGroups: [
      {
        scope: "tooling",
        items: [
          { label: "TypeScript", iconId: "typescript" },
          { label: "Node.js", iconId: "nodejs" },
          { label: "Vitest" },
          { label: "Cypress", iconId: "cypress" },
        ],
      },
      {
        scope: "frontend",
        items: [
          { label: "React", iconId: "react" },
          { label: "Vite", iconId: "vite" },
          { label: "MUI", iconId: "mui" },
        ],
      },
      {
        scope: "extension",
        items: [{ label: "VS Code Extension API" }],
      },
      {
        scope: "ai",
        items: [{ label: "Ollama (optional)", iconId: "ollama" }],
      },
    ],
  },
  {
    id: "keynest",
    slug: "keynest",
    status: "ongoing",
    github: "https://github.com/JordyNicholas/Keynest",
    messageKey: "Projects.items.keynest",
    visualKind: "abstract-vault",
    stackGroups: [
      {
        scope: "backend",
        items: [
          { label: "Java 21", iconId: "java" },
          { label: "Spring Boot", iconId: "spring" },
          { label: "Maven", iconId: "maven" },
        ],
      },
      {
        scope: "frontend",
        items: [
          { label: "Angular", iconId: "angular" },
          { label: "Angular Material" },
        ],
      },
      {
        scope: "data",
        items: [{ label: "PostgreSQL", iconId: "postgresql" }],
      },
      {
        scope: "infra",
        items: [{ label: "Docker", iconId: "docker" }],
      },
      {
        scope: "crypto",
        items: [{ label: "Argon2id" }, { label: "AES-256-GCM" }],
      },
    ],
  },
  {
    id: "monokit-api",
    slug: "monokit-api",
    status: "complete",
    github: "https://github.com/JordyNicholas/Monokit-API",
    messageKey: "Projects.items.monokitApi",
    family: "monokit",
    visualKind: "abstract-api",
    stackGroups: [
      {
        scope: "backend",
        items: [
          { label: "TypeScript", iconId: "typescript" },
          { label: "Node.js", iconId: "nodejs" },
          { label: "Fastify", iconId: "fastify" },
          { label: "Zod" },
          { label: "Clean Architecture", iconId: "cleanArchitecture" },
        ],
      },
      {
        scope: "data",
        items: [
          { label: "Prisma", iconId: "prisma" },
          { label: "PostgreSQL", iconId: "postgresql" },
          { label: "Redis", iconId: "redis" },
          { label: "BullMQ" },
        ],
      },
      {
        scope: "infra",
        items: [
          { label: "Docker", iconId: "docker" },
          { label: "OpenAPI", iconId: "openapi" },
          { label: "OpenTelemetry" },
        ],
      },
      {
        scope: "testing",
        items: [{ label: "Vitest" }],
      },
    ],
  },
  {
    id: "monokit-web",
    slug: "monokit-web",
    status: "complete",
    github: "https://github.com/JordyNicholas/Monokit-Web",
    messageKey: "Projects.items.monokitWeb",
    family: "monokit",
    visualKind: "abstract-web",
    stackGroups: [
      {
        scope: "frontend",
        items: [
          { label: "Next.js", iconId: "nextjs" },
          { label: "React", iconId: "react" },
          { label: "TypeScript", iconId: "typescript" },
          { label: "Tailwind CSS", iconId: "tailwind" },
        ],
      },
      {
        scope: "tooling",
        items: [
          { label: "openapi-typescript", iconId: "openapi" },
          { label: "Vitest" },
        ],
      },
    ],
  },
] as const;

export type ProjectId = (typeof projects)[number]["id"];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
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
