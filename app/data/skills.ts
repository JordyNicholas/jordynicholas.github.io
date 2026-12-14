/** Locale-invariant tech label in data; translated soft-skill label via message key. */
export type SkillChip =
  | { kind: "label"; id: string; label: string }
  | { kind: "message"; id: string; messageKey: `Skills.chips.${string}` };

export type SkillSubgroup = {
  id: string;
  labelKey: `Skills.groups.${string}.subgroups.${string}`;
  chips: readonly SkillChip[];
};

export type SkillGroup = {
  id: string;
  titleKey: `Skills.groups.${string}.title`;
  subgroups: readonly SkillSubgroup[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "soft",
    titleKey: "Skills.groups.soft.title",
    subgroups: [
      {
        id: "people",
        labelKey: "Skills.groups.soft.subgroups.people",
        chips: [
          { kind: "message", id: "crossFunctionalLeadership", messageKey: "Skills.chips.crossFunctionalLeadership" },
          { kind: "message", id: "facilitationTraining", messageKey: "Skills.chips.facilitationTraining" },
          { kind: "message", id: "stakeholderAlignment", messageKey: "Skills.chips.stakeholderAlignment" },
          { kind: "message", id: "clearCommunication", messageKey: "Skills.chips.clearCommunication" },
          { kind: "message", id: "ownershipUnderPressure", messageKey: "Skills.chips.ownershipUnderPressure" },
          { kind: "message", id: "teamSoftwareDevelopment", messageKey: "Skills.chips.teamSoftwareDevelopment" },
          { kind: "message", id: "debugging", messageKey: "Skills.chips.debugging" },
          { kind: "message", id: "technicalDocumentation", messageKey: "Skills.chips.technicalDocumentation" },
        ],
      },
      {
        id: "engineering",
        labelKey: "Skills.groups.soft.subgroups.engineering",
        chips: [
          { kind: "message", id: "softwareEngineering", messageKey: "Skills.chips.softwareEngineering" },
          { kind: "message", id: "systemDesign", messageKey: "Skills.chips.systemDesign" },
          { kind: "message", id: "systemsDesign", messageKey: "Skills.chips.systemsDesign" },
          { kind: "message", id: "softwareArchitecture", messageKey: "Skills.chips.softwareArchitecture" },
          { kind: "message", id: "softwareDesign", messageKey: "Skills.chips.softwareDesign" },
          { kind: "message", id: "softwareDevelopment", messageKey: "Skills.chips.softwareDevelopment" },
          { kind: "message", id: "productManagement", messageKey: "Skills.chips.productManagement" },
          { kind: "message", id: "backlogRefinement", messageKey: "Skills.chips.backlogRefinement" },
          { kind: "message", id: "requirementsSpecPackThinking", messageKey: "Skills.chips.requirementsSpecPackThinking" },
        ],
      },
      {
        id: "waysOfWorking",
        labelKey: "Skills.groups.soft.subgroups.waysOfWorking",
        chips: [
          { kind: "message", id: "agileMethodologies", messageKey: "Skills.chips.agileMethodologies" },
          { kind: "message", id: "scrum", messageKey: "Skills.chips.scrum" },
          { kind: "message", id: "sdlc", messageKey: "Skills.chips.sdlc" },
          { kind: "message", id: "stlc", messageKey: "Skills.chips.stlc" },
          { kind: "message", id: "jira", messageKey: "Skills.chips.jira" },
        ],
      },
      {
        id: "methods",
        labelKey: "Skills.groups.soft.subgroups.methods",
        chips: [
          { kind: "message", id: "pdca", messageKey: "Skills.chips.pdca" },
          { kind: "message", id: "dmaic", messageKey: "Skills.chips.dmaic" },
          { kind: "message", id: "designThinking", messageKey: "Skills.chips.designThinking" },
          { kind: "message", id: "fourLensesOfInnovation", messageKey: "Skills.chips.fourLensesOfInnovation" },
          { kind: "message", id: "brainstorming", messageKey: "Skills.chips.brainstorming" },
        ],
      },
    ],
  },
  {
    id: "frontend",
    titleKey: "Skills.groups.frontend.title",
    subgroups: [
      {
        id: "ui",
        labelKey: "Skills.groups.frontend.subgroups.ui",
        chips: [
          { kind: "label", id: "javascript", label: "JavaScript" },
          { kind: "label", id: "typescript", label: "TypeScript" },
          { kind: "label", id: "react", label: "React.js" },
          { kind: "label", id: "nextjs", label: "Next.js" },
          { kind: "label", id: "angular", label: "Angular" },
          { kind: "label", id: "htmlCss", label: "HTML/CSS" },
          { kind: "label", id: "mui", label: "MUI" },
          { kind: "label", id: "angularMaterial", label: "Angular Material" },
          { kind: "label", id: "angularCdk", label: "Angular CDK" },
          { kind: "label", id: "tailwind", label: "Tailwind CSS" },
          { kind: "label", id: "vite", label: "Vite" },
          { kind: "label", id: "reactRouter", label: "React Router" },
          { kind: "label", id: "emotion", label: "Emotion" },
          { kind: "label", id: "rxjs", label: "RxJS" },
          { kind: "label", id: "vscodeExtensionApi", label: "VS Code Extension API" },
          { kind: "label", id: "vercelV0", label: "Vercel v0" },
        ],
      },
      {
        id: "testing",
        labelKey: "Skills.groups.frontend.subgroups.testing",
        chips: [
          { kind: "label", id: "jest", label: "Jest" },
          { kind: "label", id: "cypress", label: "Cypress" },
          { kind: "label", id: "vitest", label: "Vitest" },
          { kind: "label", id: "testingLibrary", label: "Testing Library" },
          { kind: "label", id: "jasmine", label: "Jasmine" },
          { kind: "label", id: "karma", label: "Karma" },
        ],
      },
    ],
  },
  {
    id: "ai",
    titleKey: "Skills.groups.ai.title",
    subgroups: [
      {
        id: "core",
        labelKey: "Skills.groups.ai.subgroups.core",
        chips: [
          { kind: "label", id: "generativeAi", label: "Generative AI" },
          { kind: "label", id: "generativeAiForWebDevs", label: "Generative AI for web developers" },
          { kind: "label", id: "promptEngineering", label: "Prompt engineering" },
          { kind: "label", id: "llmTooling", label: "LLM tooling" },
          { kind: "label", id: "rag", label: "RAG" },
          { kind: "label", id: "langchain", label: "LangChain" },
          { kind: "label", id: "langgraph", label: "LangGraph" },
          { kind: "label", id: "crewai", label: "CrewAI" },
          { kind: "label", id: "aiAgents", label: "AI agents" },
          { kind: "label", id: "machineLearning", label: "Machine learning" },
          { kind: "label", id: "mcp", label: "MCP" },
          { kind: "label", id: "ollama", label: "Ollama" },
          { kind: "label", id: "localLlmBackends", label: "Local LLM backends" },
        ],
      },
    ],
  },
  {
    id: "backend",
    titleKey: "Skills.groups.backend.title",
    subgroups: [
      {
        id: "languages",
        labelKey: "Skills.groups.backend.subgroups.languages",
        chips: [
          { kind: "label", id: "typescript", label: "TypeScript" },
          { kind: "label", id: "nodejs", label: "Node.js" },
          { kind: "label", id: "java", label: "Java" },
          { kind: "label", id: "python", label: "Python" },
          { kind: "label", id: "c", label: "C" },
        ],
      },
      {
        id: "frameworks",
        labelKey: "Skills.groups.backend.subgroups.frameworks",
        chips: [
          { kind: "label", id: "springBoot", label: "Spring Boot" },
          { kind: "label", id: "springFramework", label: "Spring Framework" },
          { kind: "label", id: "maven", label: "Maven" },
          { kind: "label", id: "fastify", label: "Fastify" },
          { kind: "label", id: "fastapi", label: "FastAPI" },
          { kind: "label", id: "restApis", label: "REST APIs" },
          { kind: "label", id: "swaggerOpenapi", label: "Swagger / OpenAPI" },
          { kind: "label", id: "zod", label: "Zod" },
          { kind: "label", id: "websocket", label: "WebSocket" },
          { kind: "label", id: "uvicorn", label: "uvicorn" },
          { kind: "label", id: "pydantic", label: "Pydantic" },
          { kind: "label", id: "modularMonolith", label: "Modular monolith" },
        ],
      },
      {
        id: "data",
        labelKey: "Skills.groups.backend.subgroups.data",
        chips: [
          { kind: "label", id: "postgresql", label: "PostgreSQL" },
          { kind: "label", id: "amazonRds", label: "Amazon RDS" },
          { kind: "label", id: "amazonAurora", label: "Amazon Aurora" },
          { kind: "label", id: "dynamodb", label: "DynamoDB" },
          { kind: "label", id: "nosql", label: "NoSQL" },
          { kind: "label", id: "prisma", label: "Prisma" },
          { kind: "label", id: "redis", label: "Redis" },
          { kind: "label", id: "bullmq", label: "BullMQ" },
          { kind: "label", id: "etl", label: "ETL" },
        ],
      },
      {
        id: "architecture",
        labelKey: "Skills.groups.backend.subgroups.architecture",
        chips: [
          { kind: "label", id: "fullStackDevelopment", label: "Full-stack development" },
          { kind: "label", id: "backEndWebDevelopment", label: "Back-end web development" },
          { kind: "label", id: "microservices", label: "Microservices" },
          { kind: "label", id: "distributedSystems", label: "Distributed systems" },
          { kind: "label", id: "cleanArchitecture", label: "Clean Architecture" },
          { kind: "label", id: "ddd", label: "DDD" },
          { kind: "label", id: "softwareArchitecture", label: "Software architecture" },
          { kind: "label", id: "systemDesign", label: "System design" },
          { kind: "label", id: "systemsDesign", label: "Systems design" },
          { kind: "label", id: "softwareDesign", label: "Software design" },
          { kind: "label", id: "oop", label: "OOP" },
          { kind: "label", id: "eventDrivenArchitectures", label: "Event-driven architectures" },
          { kind: "label", id: "hexagonalArchitecture", label: "Hexagonal architecture / ports & adapters" },
        ],
      },
      {
        id: "security",
        labelKey: "Skills.groups.backend.subgroups.security",
        chips: [
          { kind: "label", id: "secureAuthentication", label: "Secure authentication" },
          { kind: "label", id: "applicationSecurity", label: "Application security" },
          { kind: "label", id: "dataSecurity", label: "Data security" },
          { kind: "label", id: "apiSecurity", label: "API security" },
          { kind: "label", id: "cryptography", label: "Cryptography" },
          { kind: "label", id: "argon2", label: "Argon2" },
          { kind: "label", id: "bcrypt", label: "bcrypt" },
          { kind: "label", id: "jwt", label: "JWT" },
          { kind: "label", id: "openssl", label: "OpenSSL" },
          { kind: "label", id: "amazonCognito", label: "Amazon Cognito" },
          { kind: "label", id: "iam", label: "IAM" },
          { kind: "label", id: "identityAndAccessManagement", label: "Identity and access management" },
        ],
      },
      {
        id: "testing",
        labelKey: "Skills.groups.backend.subgroups.testing",
        chips: [
          { kind: "label", id: "unitTesting", label: "Unit testing" },
          { kind: "label", id: "tdd", label: "TDD" },
          { kind: "label", id: "bdd", label: "BDD" },
          { kind: "label", id: "pytest", label: "pytest" },
          { kind: "label", id: "vitest", label: "Vitest" },
          { kind: "label", id: "mypy", label: "mypy" },
          { kind: "label", id: "ruff", label: "Ruff" },
          { kind: "label", id: "uv", label: "uv" },
        ],
      },
    ],
  },
  {
    id: "cloud",
    titleKey: "Skills.groups.cloud.title",
    subgroups: [
      {
        id: "aws",
        labelKey: "Skills.groups.cloud.subgroups.aws",
        chips: [
          { kind: "label", id: "aws", label: "Amazon Web Services" },
          { kind: "label", id: "lambda", label: "AWS Lambda" },
          { kind: "label", id: "stepFunctions", label: "AWS Step Functions" },
          { kind: "label", id: "eventBridge", label: "AWS EventBridge" },
          { kind: "label", id: "apiGateway", label: "AWS API Gateway" },
          { kind: "label", id: "s3", label: "Amazon S3" },
          { kind: "label", id: "sqs", label: "Amazon SQS" },
          { kind: "label", id: "aurora", label: "Amazon Aurora" },
          { kind: "label", id: "rds", label: "Amazon RDS" },
          { kind: "label", id: "dynamodb", label: "AWS DynamoDB" },
          { kind: "label", id: "cloudformation", label: "AWS CloudFormation" },
          { kind: "label", id: "cdk", label: "AWS CDK" },
          { kind: "label", id: "awsSdk", label: "AWS SDK" },
          { kind: "label", id: "awsIam", label: "AWS IAM" },
          { kind: "label", id: "cognito", label: "Amazon Cognito" },
          { kind: "label", id: "secretsManager", label: "AWS Secrets Manager" },
          { kind: "label", id: "cloudwatch", label: "Amazon CloudWatch" },
        ],
      },
      {
        id: "concepts",
        labelKey: "Skills.groups.cloud.subgroups.concepts",
        chips: [
          { kind: "label", id: "serverlessComputing", label: "Serverless computing" },
          { kind: "label", id: "cloudComputing", label: "Cloud computing" },
          { kind: "label", id: "infrastructureAsCode", label: "Infrastructure as code" },
        ],
      },
      {
        id: "delivery",
        labelKey: "Skills.groups.cloud.subgroups.delivery",
        chips: [
          { kind: "label", id: "cicd", label: "CI/CD" },
          { kind: "label", id: "gitlabCicd", label: "GitLab CI/CD" },
          { kind: "label", id: "git", label: "Git" },
          { kind: "label", id: "github", label: "GitHub" },
          { kind: "label", id: "gitlab", label: "GitLab" },
          { kind: "label", id: "docker", label: "Docker" },
          { kind: "label", id: "devops", label: "DevOps" },
          { kind: "label", id: "jfrogArtifactory", label: "JFrog Artifactory" },
          { kind: "label", id: "sre", label: "Site reliability engineering" },
          { kind: "label", id: "softwareObservability", label: "Software observability" },
          { kind: "label", id: "opentelemetry", label: "OpenTelemetry" },
          { kind: "label", id: "vercel", label: "Vercel" },
          { kind: "label", id: "husky", label: "Husky" },
          { kind: "label", id: "dependencyCruiser", label: "dependency-cruiser" },
        ],
      },
    ],
  },
] as const;