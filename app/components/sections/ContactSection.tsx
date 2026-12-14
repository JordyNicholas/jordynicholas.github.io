"use client";

import { Box, Button, Stack, Typography } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import GitHubIcon from "@mui/icons-material/GitHub";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import { useLocale, useTranslations } from "next-intl";
import { cvPathForLocale, site, type SiteLocale } from "@/app/data/site";

const professionalLinks = [
  {
    id: "linkedIn" as const,
    href: site.links.linkedIn,
    icon: <LinkedInIcon />,
    external: true,
  },
  {
    id: "email" as const,
    href: site.links.email,
    icon: <EmailOutlinedIcon />,
    external: false,
  },
  {
    id: "whatsApp" as const,
    href: site.links.whatsApp,
    icon: <WhatsAppIcon />,
    external: true,
  },
  {
    id: "gitHub" as const,
    href: site.links.gitHub,
    icon: <GitHubIcon />,
    external: true,
  },
];

export function ContactSection() {
  const t = useTranslations("Contact");
  const locale = useLocale() as SiteLocale;
  const cvHref = cvPathForLocale(locale === "pt" ? "pt" : "en");

  return (
    <Box
      component="section"
      id="contact"
      sx={{
        scrollMarginTop: 16,
        py: { xs: 5, md: 8 },
      }}
    >
      <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 3 }}>
        {t("title")}
      </Typography>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        useFlexGap
        spacing={1.5}
        sx={{ flexWrap: "wrap", alignItems: { xs: "stretch", sm: "center" } }}
      >
        {professionalLinks.map((link) => (
          <Button
            key={link.id}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            variant="outlined"
            size="large"
            startIcon={link.icon}
            sx={{ minHeight: 44, justifyContent: { xs: "flex-start", sm: "center" } }}
          >
            {t(`links.${link.id}`)}
          </Button>
        ))}
        <Button
          href={cvHref}
          download
          variant="contained"
          size="large"
          startIcon={<DownloadOutlinedIcon />}
          sx={{ minHeight: 44, justifyContent: { xs: "flex-start", sm: "center" } }}
        >
          {t("links.cv")}
        </Button>
      </Stack>
    </Box>
  );
}
