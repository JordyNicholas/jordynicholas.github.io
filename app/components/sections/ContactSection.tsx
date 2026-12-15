"use client";

import { Link, Stack, Typography } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import GitHubIcon from "@mui/icons-material/GitHub";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import { useLocale, useTranslations } from "next-intl";
import { cvPathForLocale, site, type SiteLocale } from "@/app/data/site";
import { SectionFrame } from "./SectionFrame";

const professionalLinks = [
  { id: "linkedIn" as const, href: site.links.linkedIn, external: true, Icon: LinkedInIcon },
  { id: "email" as const, href: site.links.email, external: false, Icon: EmailOutlinedIcon },
  { id: "whatsApp" as const, href: site.links.whatsApp, external: true, Icon: WhatsAppIcon },
  { id: "gitHub" as const, href: site.links.gitHub, external: true, Icon: GitHubIcon },
];

export function ContactSection() {
  const t = useTranslations("Contact");
  const locale = useLocale() as SiteLocale;
  const cvHref = cvPathForLocale(locale === "pt" ? "pt" : "en");

  return (
    <SectionFrame id="contact" title={t("title")} intro={t("invite")}>
      <Stack
        direction="row"
        useFlexGap
        spacing={{ xs: 1.5, sm: 2.5 }}
        sx={{ flexWrap: "wrap", alignItems: "center" }}
      >
        {professionalLinks.map(({ id, href, external, Icon }) => (
          <Link
            key={id}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            underline="none"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              fontWeight: 600,
              fontSize: "1.05rem",
              color: "text.secondary",
              py: 1.25,
              px: 1.5,
              borderRadius: 999,
              border: "1px solid",
              borderColor: "divider",
              "&:hover": {
                color: "primary.main",
                borderColor: "primary.main",
              },
            }}
          >
            <Icon fontSize="small" />
            <Typography component="span" sx={{ fontWeight: 600, fontSize: "inherit" }}>
              {t(`links.${id}`)}
            </Typography>
          </Link>
        ))}
        <Link
          href={cvHref}
          download
          underline="none"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            fontWeight: 700,
            fontSize: "1.05rem",
            color: "primary.main",
            py: 1.25,
            px: 1.5,
            borderRadius: 999,
            border: "1px solid",
            borderColor: "primary.main",
          }}
        >
          <DescriptionOutlinedIcon fontSize="small" />
          {t("links.cv")}
        </Link>
      </Stack>
    </SectionFrame>
  );
}
