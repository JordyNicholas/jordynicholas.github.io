import { Box, Typography } from "@mui/material";

type Props = {
  id: string;
  title: string;
  description?: string;
};

export function SectionPlaceholder({ id, title, description }: Props) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        scrollMarginTop: 16,
        py: 4,
        minHeight: 120,
      }}
    >
      <Typography variant="h4" component="h2" gutterBottom>
        {title}
      </Typography>
      {description ? (
        <Typography color="text.secondary">{description}</Typography>
      ) : null}
    </Box>
  );
}
