/**
 * Locale-invariant site links and asset paths.
 * Visible labels come from messages/ once next-intl is wired (C2).
 */
export const site = {
  name: "Jordy Nicholas",
  links: {
    linkedIn: "https://www.linkedin.com/in/jordy-nicholas/",
    email: "mailto:JordyNCdaSilva@live.com",
    whatsApp: "https://wa.me/5512982088663",
    gitHub: "https://github.com/JordyNicholas",
  },
  cv: {
    en: "/cv/jordy-nicholas-en.pdf",
    pt: "/cv/jordy-nicholas-pt.pdf",
  },
} as const;

export type SiteLocale = keyof typeof site.cv;

/** Temporary until next-intl locale is the source of truth (C2.1). */
export const LOCALE_STORAGE_KEY = "portfolio-locale";

export function cvPathForLocale(locale: SiteLocale): string {
  return site.cv[locale];
}
