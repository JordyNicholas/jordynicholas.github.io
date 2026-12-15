import type { SkillChip } from "@/app/data/skills";
import { techIconMap } from "./techIconMap";

/** Map skill chip ids / soft-skill message chips onto techIconMap keys. */
const chipIdToIconId: Record<string, string> = {
  javascript: "javascript",
  typescript: "typescript",
  react: "react",
  nextjs: "nextjs",
  angular: "angular",
  mui: "mui",
  tailwind: "tailwind",
  vite: "vite",
  jest: "jest",
  cypress: "cypress",
  vitest: "vitest",
  nodejs: "nodejs",
  java: "java",
  python: "python",
  springBoot: "spring",
  springFramework: "spring",
  maven: "maven",
  fastify: "fastify",
  fastapi: "fastapi",
  swaggerOpenapi: "openapi",
  postgresql: "postgresql",
  amazonRds: "aws",
  amazonAurora: "aws",
  dynamodb: "aws",
  prisma: "prisma",
  redis: "redis",
  docker: "docker",
  aws: "aws",
  awsLambda: "aws",
  apiGateway: "aws",
  stepFunctions: "aws",
  cloudFormation: "aws",
  cdk: "aws",
  s3: "aws",
  sqs: "aws",
  eventBridge: "aws",
  cloudWatch: "aws",
  ollama: "ollama",
  langchain: "langchain",
  langgraph: "langgraph",
  crossFunctionalLeadership: "crossFunctional",
  softwareArchitecture: "cleanArchitecture",
  cleanArchitecture: "cleanArchitecture",
  systemDesign: "modules",
  systemsDesign: "modules",
  ownershipUnderPressure: "alarms",
  technicalDocumentation: "playbooks",
};

export function iconIdForSkillChip(chip: SkillChip): string | undefined {
  const mapped = chipIdToIconId[chip.id];
  if (mapped && techIconMap[mapped]) return mapped;
  if (techIconMap[chip.id]) return chip.id;
  return undefined;
}
