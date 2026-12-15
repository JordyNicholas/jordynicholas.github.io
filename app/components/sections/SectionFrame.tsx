import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { fontVars } from "@/theme/fontTokens";

type Props = {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

/**
 * Shared landing-section chrome: anchor, vertical rhythm, heading, optional intro.
 */
export function SectionFrame({ id, title, intro, children }: Props) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        scrollMarginTop: 88,
        py: { xs: 7, md: 10 },
      }}
    >
      <Typography
        variant="h4"
        component="h2"
        sx={{
          fontFamily: `var(${fontVars.fraunces})`,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          mb: intro ? 1.5 : 4,
        }}
      >
        {title}
      </Typography>
      {intro ? (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            mb: 4,
            maxWidth: "36em",
            fontSize: { xs: "1.05rem", md: "1.125rem" },
            lineHeight: 1.65,
          }}
        >
          {intro}
        </Typography>
      ) : null}
      {children}
    </Box>
  );
}
