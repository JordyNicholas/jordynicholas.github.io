import type { SvgIconComponent } from "@mui/icons-material";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import ArchitectureOutlinedIcon from "@mui/icons-material/ArchitectureOutlined";
import CloudOutlinedIcon from "@mui/icons-material/CloudOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import SchemaOutlinedIcon from "@mui/icons-material/SchemaOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import {
  SiAngular,
  SiBun,
  SiCypress,
  SiDocker,
  SiFastapi,
  SiFastify,
  SiGooglegemini,
  SiJavascript,
  SiJest,
  SiLangchain,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiOpenapiinitiative,
  SiOpenjdk,
  SiPostgresql,
  SiPrisma,
  SiPytest,
  SiPython,
  SiReact,
  SiRedis,
  SiRust,
  SiSpring,
  SiApachemaven,
  SiSvelte,
  SiTailwindcss,
  SiTauri,
  SiTypescript,
  SiVite,
  SiVitest,
  SiZod,
} from "@icons-pack/react-simple-icons";
import type { ComponentType, SVGProps } from "react";

type SimpleIcon = ComponentType<
  SVGProps<SVGSVGElement> & { title?: string; size?: number | string; color?: string }
>;

export type IconSource =
  | { kind: "simple"; Icon: SimpleIcon }
  | { kind: "mui"; Icon: SvgIconComponent };

/**
 * Shared icon ids for About / Skills / (later) project stacks.
 * Unknown ids render label-only — never a broken glyph.
 * AWS mark: Simple Icons dropped trademarked Amazon icons — use MUI cloud.
 */
export const techIconMap: Record<string, IconSource> = {
  typescript: { kind: "simple", Icon: SiTypescript },
  javascript: { kind: "simple", Icon: SiJavascript },
  nodejs: { kind: "simple", Icon: SiNodedotjs },
  react: { kind: "simple", Icon: SiReact },
  nextjs: { kind: "simple", Icon: SiNextdotjs },
  angular: { kind: "simple", Icon: SiAngular },
  mui: { kind: "simple", Icon: SiMui },
  tailwind: { kind: "simple", Icon: SiTailwindcss },
  vite: { kind: "simple", Icon: SiVite },
  aws: { kind: "mui", Icon: CloudOutlinedIcon },
  postgresql: { kind: "simple", Icon: SiPostgresql },
  python: { kind: "simple", Icon: SiPython },
  rust: { kind: "simple", Icon: SiRust },
  zod: { kind: "simple", Icon: SiZod },
  pytest: { kind: "simple", Icon: SiPytest },
  java: { kind: "simple", Icon: SiOpenjdk },
  spring: { kind: "simple", Icon: SiSpring },
  maven: { kind: "simple", Icon: SiApachemaven },
  fastify: { kind: "simple", Icon: SiFastify },
  fastapi: { kind: "simple", Icon: SiFastapi },
  openapi: { kind: "simple", Icon: SiOpenapiinitiative },
  prisma: { kind: "simple", Icon: SiPrisma },
  redis: { kind: "simple", Icon: SiRedis },
  docker: { kind: "simple", Icon: SiDocker },
  jest: { kind: "simple", Icon: SiJest },
  cypress: { kind: "simple", Icon: SiCypress },
  ollama: { kind: "simple", Icon: SiOllama },
  langchain: { kind: "simple", Icon: SiLangchain },
  svelte: { kind: "simple", Icon: SiSvelte },
  bun: { kind: "simple", Icon: SiBun },
  tauri: { kind: "simple", Icon: SiTauri },
  vitest: { kind: "simple", Icon: SiVitest },
  gemini: { kind: "simple", Icon: SiGooglegemini },
  langgraph: { kind: "mui", Icon: HubOutlinedIcon },
  eventDriven: { kind: "mui", Icon: HubOutlinedIcon },
  cleanArchitecture: { kind: "mui", Icon: ArchitectureOutlinedIcon },
  alarms: { kind: "mui", Icon: NotificationsActiveOutlinedIcon },
  contracts: { kind: "mui", Icon: SchemaOutlinedIcon },
  modules: { kind: "mui", Icon: AccountTreeOutlinedIcon },
  teamLead: { kind: "mui", Icon: GroupsOutlinedIcon },
  crossFunctional: { kind: "mui", Icon: HandshakeOutlinedIcon },
  playbooks: { kind: "mui", Icon: SpeedOutlinedIcon },
};

export function resolveIcon(iconId: string): IconSource | undefined {
  return techIconMap[iconId];
}
