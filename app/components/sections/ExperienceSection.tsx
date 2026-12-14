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
import { SectionFrame } from "./SectionFrame";
import { sectionCardSx } from "./sectionCardSx";

export async function ExperienceSection() {
  const t = await getTranslations("Experience");

  return (
    <SectionFrame id="experience" title={t("title")}>
      <Stack spacing={2.5}>
        {experienceEntries.map((entry) => {
          const itemPath = entry.messageKey.replace(/^Experience\./, "");
          const bullets = t.raw(`${itemPath}.bullets`) as string[];

          return (
            <Paper key={entry.id} component="article" elevation={0} sx={sectionCardSx}>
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
    </SectionFrame>
  );
}
