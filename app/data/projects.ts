export type ProjectStatus = "ongoing" | "complete";

export type ProjectVisualKind =
  | "abstract-api"
  | "abstract-cli"
  | "abstract-vault"
  | "abstract-web"
  | "screenshot";

export type Project = {
  id: string;
  /** URL segment under `/[locale]/projects/[slug]`. */
  slug: string;
  status: ProjectStatus;
  github: string;
  stack: string[];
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
    stack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "uv",
      "pytest",
      "Ruff",
      "mypy",
      "LangGraph",
      "CrewAI",
      "RAG",
      "React (roadmap)",
    ],
  },
  {
    id: "tokenforge",
    slug: "tokenforge",
    status: "complete",
    github: "https://github.com/JordyNicholas/TokenForge",
    messageKey: "Projects.items.tokenforge",
    visualKind: "abstract-cli",
    stack: [
      "TypeScript",
      "Node.js",
      "Vite",
      "React",
      "MUI",
      "VS Code Extension API",
      "Cypress",
      "Vitest",
      "Ollama (optional)",
    ],
  },
  {
    id: "keynest",
    slug: "keynest",
    status: "ongoing",
    github: "https://github.com/JordyNicholas/Keynest",
    messageKey: "Projects.items.keynest",
    visualKind: "abstract-vault",
    stack: [
      "Java 21",
      "Spring Boot",
      "Maven",
      "Angular",
      "Angular Material",
      "PostgreSQL",
      "Docker",
      "Argon2id",
      "AES-256-GCM",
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
    stack: [
      "TypeScript",
      "Node.js",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "BullMQ",
      "Redis",
      "Docker",
      "OpenAPI",
      "OpenTelemetry",
      "Vitest",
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
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "openapi-typescript",
      "Vitest",
    ],
  },
] as const;

export type ProjectId = (typeof projects)[number]["id"];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Convention path under `public/projects/` once a real print is dropped in. */
export function projectScreenshotPath(
  slug: string,
  ext: "png" | "webp" | "jpg" = "png",
): string {
  return `/projects/${slug}.${ext}`;
}
