import {
  Box,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { getTranslations } from "next-intl/server";
import { experienceEntries } from "@/app/data/experience";

export async function ExperienceSection() {
  const t = await getTranslations("Experience");

  return (
    <Box
      component="section"
      id="experience"
      sx={{
        scrollMarginTop: 16,
        py: { xs: 5, md: 8 },
      }}
    >
      <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 3 }}>
        {t("title")}
      </Typography>
      <Stack spacing={2.5}>
        {experienceEntries.map((entry) => {
          const itemPath = entry.messageKey.replace(/^Experience\./, "");
          const bullets = t.raw(`${itemPath}.bullets`) as string[];

          return (
            <Paper
              key={entry.id}
              component="article"
              variant="outlined"
              sx={{
                p: { xs: 2.5, md: 3 },
                bgcolor: "background.paper",
                transition: "transform 180ms ease, box-shadow 180ms ease",
                "@media (prefers-reduced-motion: reduce)": {
                  transition: "none",
                },
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: 3,
                  "@media (prefers-reduced-motion: reduce)": {
                    transform: "none",
                    boxShadow: 1,
                  },
                },
              }}
            >
              <Stack spacing={1.5}>
                <Box>
                  <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
                    {t(`${itemPath}.position`)}
                  </Typography>
                  <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 600 }}>
                    {entry.company}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t(`${itemPath}.dates`)}
                    {" · "}
                    {t(`${itemPath}.location`)}
                  </Typography>
                </Box>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ lineHeight: 1.65 }}
                >
                  {t(`${itemPath}.description`)}
                </Typography>
                <List dense disablePadding sx={{ listStyleType: "disc", pl: 2.5 }}>
                  {bullets.map((bullet) => (
                    <ListItem
                      key={bullet.slice(0, 64)}
                      disableGutters
                      sx={{ display: "list-item", py: 0.5, pl: 0 }}
                    >
                      <ListItemText
                        primary={bullet}
                        slotProps={{
                          primary: {
                            variant: "body2",
                            color: "text.secondary",
                            sx: { lineHeight: 1.6 },
                          },
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Stack>
            </Paper>
          );
        })}
      </Stack>
    </Box>
  );
}
