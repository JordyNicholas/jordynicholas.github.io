export const navItems = [
  { id: "about", href: "#about" },
  { id: "experience", href: "#experience" },
  { id: "education", href: "#education" },
  { id: "skills", href: "#skills" },
  { id: "projects", href: "#projects" },
  { id: "personal", href: "#personal" },
  { id: "contact", href: "#contact" },
] as const;

export type NavItemId = (typeof navItems)[number]["id"];
