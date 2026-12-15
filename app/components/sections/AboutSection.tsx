import { Box, Chip, Stack, Typography } from "@mui/material";
import CloudOutlinedIcon from "@mui/icons-material/CloudOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { getTranslations } from "next-intl/server";
import { SectionFrame } from "./SectionFrame";
import { fontVars } from "@/theme/fontTokens";

const panels = [
  { id: "engineer" as const, Icon: CloudOutlinedIcon },
  { id: "builder" as const, Icon: GroupsOutlinedIcon },
];

export async function AboutSection() {
  const t = await getTranslations("About");
  const paragraphs = t.raw("paragraphs") as string[];
  const lead = paragraphs.slice(0, 2);
  const rest = paragraphs.slice(2);

  return (
    <SectionFrame id="about" title={t("title")}>
      <Stack spacing={5}>
        <Stack spacing={2.5} sx={{ maxWidth: "40em" }}>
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
            gap: { xs: 3, md: 4 },
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          }}
        >
          {panels.map(({ id, Icon }) => {
            const chips = t.raw(`panels.${id}.chips`) as string[];
            return (
              <Box
                key={id}
                sx={{
                  p: { xs: 2.5, md: 3 },
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "transparent",
                }}
              >
                <Stack spacing={2}>
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    <Icon color="primary" />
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
                    {chips.map((chip) => (
                      <Chip
                        key={chip}
                        label={chip}
                        size="small"
                        variant="outlined"
                        sx={{ borderColor: "divider" }}
                      />
                    ))}
                  </Stack>
                </Stack>
              </Box>
            );
          })}
        </Box>

        <Stack spacing={2.5} sx={{ maxWidth: "40em" }}>
          {rest.map((paragraph) => (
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
      </Stack>
    </SectionFrame>
  );
}
