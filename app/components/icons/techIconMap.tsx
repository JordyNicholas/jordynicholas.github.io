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
  SiCypress,
  SiJavascript,
  SiJest,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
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
  aws: { kind: "mui", Icon: CloudOutlinedIcon },
  postgresql: { kind: "simple", Icon: SiPostgresql },
  python: { kind: "simple", Icon: SiPython },
  jest: { kind: "simple", Icon: SiJest },
  cypress: { kind: "simple", Icon: SiCypress },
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
