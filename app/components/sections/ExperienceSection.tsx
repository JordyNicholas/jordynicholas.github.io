import { Box, List, ListItem, ListItemText, Stack, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { experienceEntries } from "@/app/data/experience";
import { SectionFrame } from "./SectionFrame";

export async function ExperienceSection() {
  const t = await getTranslations("Experience");

  return (
    <SectionFrame id="experience" title={t("title")}>
      <Stack spacing={0} divider={<Box sx={{ borderTop: "1px solid", borderColor: "divider" }} />}>
        {experienceEntries.map((entry) => {
          const itemPath = entry.messageKey.replace(/^Experience\./, "");
          const bullets = t.raw(`${itemPath}.bullets`) as string[];

          return (
            <Box
              key={entry.id}
              component="article"
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "11rem 1fr" },
                gap: { xs: 1.5, md: 4 },
                py: { xs: 3.5, md: 4 },
              }}
            >
              <Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontWeight: 600, letterSpacing: "0.02em" }}
                >
                  {t(`${itemPath}.dates`)}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                  {t(`${itemPath}.location`)}
                </Typography>
              </Box>
              <Stack spacing={1.5}>
                <Box>
                  <Typography
                    component="h3"
                    sx={{ fontWeight: 700, fontSize: "1.2rem", letterSpacing: "-0.02em" }}
                  >
                    {t(`${itemPath}.position`)}
                  </Typography>
                  <Typography color="primary" sx={{ fontWeight: 600, mt: 0.25 }}>
                    {entry.company}
                  </Typography>
                </Box>
                <Typography color="text.secondary" sx={{ lineHeight: 1.65, maxWidth: "42em" }}>
                  {t(`${itemPath}.description`)}
                </Typography>
                <List dense disablePadding sx={{ listStyleType: "disc", pl: 2.5 }}>
                  {bullets.map((bullet) => (
                    <ListItem
                      key={bullet.slice(0, 64)}
                      disableGutters
                      sx={{ display: "list-item", py: 0.4, pl: 0 }}
                    >
                      <ListItemText
                        primary={bullet}
                        slotProps={{
                          primary: {
                            variant: "body2",
                            color: "text.secondary",
                            sx: { lineHeight: 1.55 },
                          },
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </SectionFrame>
  );
}
