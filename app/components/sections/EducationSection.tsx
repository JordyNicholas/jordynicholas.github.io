import { Box, List, ListItem, ListItemText, Stack, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { educationEntries } from "@/app/data/education";
import { SectionFrame } from "./SectionFrame";

type EducationItemMessages = {
  school: string;
  degree: string;
  period: string;
  description: string;
  grade?: string;
  focus?: string[];
  highlights?: string[];
};

export async function EducationSection() {
  const t = await getTranslations("Education");

  return (
    <SectionFrame id="education" title={t("title")}>
      <Stack
        spacing={0}
        divider={<Box sx={{ borderTop: "1px solid", borderColor: "divider" }} />}
      >
        {educationEntries.map((entry) => {
          const itemPath = entry.messageKey.replace(/^Education\./, "");
          const item = t.raw(itemPath) as EducationItemMessages;
          const detailBullets = item.focus ?? item.highlights ?? [];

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
                  sx={{ fontWeight: 600 }}
                >
                  {item.period}
                </Typography>
                {item.grade ? (
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                    {item.grade}
                  </Typography>
                ) : null}
              </Box>
              <Stack spacing={1.5}>
                <Box>
                  <Typography
                    component="h3"
                    sx={{ fontWeight: 700, fontSize: "1.2rem", letterSpacing: "-0.02em" }}
                  >
                    {item.school}
                  </Typography>
                  <Typography color="primary" sx={{ fontWeight: 600, mt: 0.25 }}>
                    {item.degree}
                  </Typography>
                </Box>
                <Typography color="text.secondary" sx={{ lineHeight: 1.65, maxWidth: "42em" }}>
                  {item.description}
                </Typography>
                {detailBullets.length > 0 ? (
                  <List dense disablePadding sx={{ listStyleType: "disc", pl: 2.5 }}>
                    {detailBullets.map((bullet) => (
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
                ) : null}
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </SectionFrame>
  );
}
