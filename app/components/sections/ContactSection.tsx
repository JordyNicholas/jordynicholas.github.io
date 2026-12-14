"use client";

import { Link, Stack } from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import { cvPathForLocale, site, type SiteLocale } from "@/app/data/site";
import { SectionFrame } from "./SectionFrame";

const professionalLinks = [
  { id: "linkedIn" as const, href: site.links.linkedIn, external: true },
  { id: "email" as const, href: site.links.email, external: false },
  { id: "whatsApp" as const, href: site.links.whatsApp, external: true },
  { id: "gitHub" as const, href: site.links.gitHub, external: true },
];

export function ContactSection() {
  const t = useTranslations("Contact");
  const locale = useLocale() as SiteLocale;
  const cvHref = cvPathForLocale(locale === "pt" ? "pt" : "en");

  return (
    <SectionFrame id="contact" title={t("title")}>
      <Stack
        direction="row"
        useFlexGap
        spacing={{ xs: 2, sm: 3 }}
        sx={{ flexWrap: "wrap", alignItems: "center" }}
      >
        {professionalLinks.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            underline="hover"
            sx={{
              fontWeight: 600,
              fontSize: "1.05rem",
              color: "text.secondary",
              py: 1,
              "&:hover": { color: "primary.main" },
            }}
          >
            {t(`links.${link.id}`)}
          </Link>
        ))}
        <Link
          href={cvHref}
          download
          underline="hover"
          sx={{
            fontWeight: 700,
            fontSize: "1.05rem",
            color: "primary.main",
            py: 1,
          }}
        >
          {t("links.cv")}
        </Link>
      </Stack>
    </SectionFrame>
  );
}
