/**
 * Locale-invariant site links and asset paths.
 * Visible labels come from `messages/`.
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

export function cvPathForLocale(locale: SiteLocale): string {
  return site.cv[locale];
}
