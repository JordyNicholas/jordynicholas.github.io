import { Box, Stack, Typography } from "@mui/material";
import ArchitectureOutlinedIcon from "@mui/icons-material/ArchitectureOutlined";
import CloudOutlinedIcon from "@mui/icons-material/CloudOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import WebAssetOutlinedIcon from "@mui/icons-material/WebAssetOutlined";
import type { SvgIconComponent } from "@mui/icons-material";
import { getTranslations } from "next-intl/server";
import { IconChip } from "@/app/components/icons/IconChip";
import { SectionFrame } from "./SectionFrame";
import { fontVars } from "@/theme/fontTokens";

const panelMeta: {
  id: "howIBuild" | "cloudBackend" | "frontend" | "leadershipOps";
  Icon: SvgIconComponent;
}[] = [
  { id: "howIBuild", Icon: ArchitectureOutlinedIcon },
  { id: "cloudBackend", Icon: CloudOutlinedIcon },
  { id: "frontend", Icon: WebAssetOutlinedIcon },
  { id: "leadershipOps", Icon: GroupsOutlinedIcon },
];

type PanelItem = { label: string; iconId: string };

export async function AboutSection() {
  const t = await getTranslations("About");
  const lead = t.raw("lead") as string[];

  return (
    <SectionFrame id="about" title={t("title")}>
      <Stack spacing={5}>
        <Stack spacing={2} sx={{ maxWidth: "40em" }}>
          {lead.map((paragraph) => (
            <Typography
              key={paragraph.slice(0, 48)}
              variant="body1"
              color="text.secondary"
              sx={{
                fontSize: { xs: "1.05rem", md: "1.125rem" },
                lineHeight: 1.7,
              }}
            >
              {paragraph}
            </Typography>
          ))}
        </Stack>

        <Box
          sx={{
            display: "grid",
            gap: { xs: 3, md: 3.5 },
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          }}
        >
          {panelMeta.map(({ id, Icon }) => {
            const items = t.raw(`panels.${id}.items`) as PanelItem[];
            return (
              <Box
                key={id}
                sx={{
                  p: { xs: 2.5, md: 3 },
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Stack spacing={2}>
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    <Icon color="primary" aria-hidden />
                    <Typography
                      component="h3"
                      sx={{
                        fontFamily: `var(${fontVars.fraunces})`,
                        fontWeight: 600,
                        fontSize: "1.35rem",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {t(`panels.${id}.title`)}
                    </Typography>
                  </Stack>
                  <Typography
                    color="text.secondary"
                    sx={{ lineHeight: 1.65, fontSize: "0.98rem" }}
                  >
                    {t(`panels.${id}.blurb`)}
                  </Typography>
                  <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                    {items.map((item) => (
                      <IconChip
                        key={`${id}-${item.label}`}
                        label={item.label}
                        iconId={item.iconId}
                      />
                    ))}
                  </Stack>
                </Stack>
              </Box>
            );
          })}
        </Box>
      </Stack>
    </SectionFrame>
  );
}
