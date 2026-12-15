/**
 * Home-section anchors as root-relative hashes so they work from detail routes
 * (`/en/projects/…` → `/en#projects`) via next-intl `Link`.
 */
export const navItems = [
  { id: "about", href: "/#about" },
  { id: "experience", href: "/#experience" },
  { id: "education", href: "/#education" },
  { id: "skills", href: "/#skills" },
  { id: "projects", href: "/#projects" },
  { id: "personal", href: "/#personal" },
  { id: "contact", href: "/#contact" },
] as const;

export type NavItemId = (typeof navItems)[number]["id"];

/** Always visible in the desktop app bar. */
export const primaryNavItems = navItems.filter((item) =>
  item.id === "about" || item.id === "projects" || item.id === "contact",
);

/** Desktop “More” menu + still listed in the mobile drawer. */
export const moreNavItems = navItems.filter(
  (item) =>
    item.id === "experience" ||
    item.id === "education" ||
    item.id === "skills" ||
    item.id === "personal",
);
