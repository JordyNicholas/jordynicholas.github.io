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
import { educationEntries } from "@/app/data/education";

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
    <Box
      component="section"
      id="education"
      sx={{
        scrollMarginTop: 16,
        py: { xs: 5, md: 8 },
      }}
    >
      <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 3 }}>
        {t("title")}
      </Typography>
      <Stack spacing={2.5}>
        {educationEntries.map((entry) => {
          const itemPath = entry.messageKey.replace(/^Education\./, "");
          const item = t.raw(itemPath) as EducationItemMessages;
          const detailBullets = item.focus ?? item.highlights ?? [];

          return (
            <Paper
              key={entry.id}
              component="article"
              variant="outlined"
              sx={{
                p: { xs: 2.5, md: 3 },
                bgcolor: "background.paper",
              }}
            >
              <Stack spacing={1.5}>
                <Box>
                  <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
                    {item.school}
                  </Typography>
                  <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 600 }}>
                    {item.degree}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.period}
                    {item.grade ? ` · ${item.grade}` : null}
                  </Typography>
                </Box>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ lineHeight: 1.65 }}
                >
                  {item.description}
                </Typography>
                {detailBullets.length > 0 ? (
                  <List
                    dense
                    disablePadding
                    sx={{ listStyleType: "disc", pl: 2.5 }}
                  >
                    {detailBullets.map((bullet) => (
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
                ) : null}
              </Stack>
            </Paper>
          );
        })}
      </Stack>
    </Box>
  );
}
