"use client";

import { Box, Link as MuiLink, Stack, Typography } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import { useTranslations } from "next-intl";
import { primaryNavItems } from "@/app/data/nav";
import { site } from "@/app/data/site";
import { Link } from "@/i18n/navigation";
import { LocaleToggle } from "./LocaleToggle";
import { ThemeToggle } from "./ThemeToggle";
import { fontVars } from "@/theme/fontTokens";

const socials = [
  { href: site.links.linkedIn, Icon: LinkedInIcon, label: "LinkedIn" },
  { href: site.links.email, Icon: EmailOutlinedIcon, label: "Email" },
  { href: site.links.gitHub, Icon: GitHubIcon, label: "GitHub" },
];

export function SiteFooter() {
  const tNav = useTranslations("Nav");
  const t = useTranslations("Footer");

  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        zIndex: 1,
        mt: { xs: 4, md: 8 },
        pt: { xs: 6, md: 10 },
        pb: { xs: 4, md: 6 },
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: { xs: 2, sm: 3 },
        }}
      >
        <Typography
          component="p"
          sx={{
            fontFamily: `var(${fontVars.fraunces})`,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            fontSize: { xs: "2.75rem", sm: "4rem", md: "5.5rem" },
            lineHeight: 0.95,
            mb: { xs: 4, md: 6 },
          }}
        >
          {t("wordmark")}
        </Typography>

        <Box
          sx={{
            display: "grid",
            gap: 4,
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr 1fr" },
            mb: 5,
          }}
        >
          <Box>
            <Typography
              variant="overline"
              color="text.secondary"
              sx={{ letterSpacing: "0.12em" }}
            >
              {t("menu")}
            </Typography>
            <Stack spacing={1} sx={{ mt: 1.5 }}>
              {primaryNavItems.map((item) => (
                <MuiLink
                  key={item.id}
                  component={Link}
                  href={item.href}
                  underline="hover"
                  color="text.secondary"
                  sx={{ fontWeight: 500, width: "fit-content" }}
                >
                  {tNav(item.id)}
                </MuiLink>
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography
              variant="overline"
              color="text.secondary"
              sx={{ letterSpacing: "0.12em" }}
            >
              {t("contact")}
            </Typography>
            <Stack spacing={1} sx={{ mt: 1.5 }}>
              <MuiLink
                href={site.links.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
                color="text.secondary"
                sx={{ fontWeight: 500, width: "fit-content" }}
              >
                LinkedIn
              </MuiLink>
              <MuiLink
                href={site.links.email}
                underline="hover"
                color="text.secondary"
                sx={{ fontWeight: 500, width: "fit-content" }}
              >
                Email
              </MuiLink>
              <MuiLink
                href={site.links.gitHub}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
                color="text.secondary"
                sx={{ fontWeight: 500, width: "fit-content" }}
              >
                GitHub
              </MuiLink>
            </Stack>
          </Box>

          <Box>
            <Stack direction="row" spacing={1.5} sx={{ mt: { xs: 0, sm: 3.5 } }}>
              {socials.map(({ href, Icon, label }) => (
                <MuiLink
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  color="text.secondary"
                  sx={{
                    display: "inline-flex",
                    p: 1,
                    borderRadius: 1,
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  <Icon />
                </MuiLink>
              ))}
            </Stack>
          </Box>
        </Box>

        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
            <LocaleToggle />
            <ThemeToggle />
          </Stack>
          <MuiLink
            component={Link}
            href="/#hero"
            underline="hover"
            color="text.secondary"
            sx={{ fontWeight: 600, fontSize: "0.9rem" }}
          >
            {t("backToTop")}
          </MuiLink>
        </Stack>
      </Box>
    </Box>
  );
}
