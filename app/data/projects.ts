export type ProjectStatus = "ongoing" | "complete";

export type Project = {
  id: string;
  status: ProjectStatus;
  github: string;
  stack: string[];
  family?: "monokit";
  /** Prefix for next-intl keys, e.g. `Projects.items.specwright`. */
  messageKey: `Projects.items.${string}`;
};

export const projects: readonly Project[] = [
  {
    id: "specwright",
    status: "ongoing",
    github: "https://github.com/JordyNicholas/Specwright",
    messageKey: "Projects.items.specwright",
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
    status: "complete",
    github: "https://github.com/JordyNicholas/TokenForge",
    messageKey: "Projects.items.tokenforge",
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
    status: "ongoing",
    github: "https://github.com/JordyNicholas/Keynest",
    messageKey: "Projects.items.keynest",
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
    status: "complete",
    github: "https://github.com/JordyNicholas/Monokit-API",
    messageKey: "Projects.items.monokitApi",
    family: "monokit",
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
    status: "complete",
    github: "https://github.com/JordyNicholas/Monokit-Web",
    messageKey: "Projects.items.monokitWeb",
    family: "monokit",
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