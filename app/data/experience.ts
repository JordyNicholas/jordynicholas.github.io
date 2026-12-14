export type ExperienceEntry = {
  id: string;
  company: string;
  order: number;
  /** Prefix for next-intl keys, e.g. `Experience.items.coforge`. */
  messageKey: `Experience.items.${string}`;
};

export const experienceEntries: readonly ExperienceEntry[] = [
  {
    id: "coforge-se",
    company: "Coforge",
    order: 1,
    messageKey: "Experience.items.coforge",
  },
  {
    id: "encora-specialist",
    company: "Encora Inc.",
    order: 2,
    messageKey: "Experience.items.encoraSpecialist",
  },
  {
    id: "encora-se",
    company: "Encora Inc.",
    order: 3,
    messageKey: "Experience.items.encoraSe",
  },
  {
    id: "maxion-innovation",
    company: "Iochpe-Maxion S.A.",
    order: 4,
    messageKey: "Experience.items.maxionInnovation",
  },
  {
    id: "maxion-team-lead",
    company: "Iochpe-Maxion S.A.",
    order: 5,
    messageKey: "Experience.items.maxionTeamLead",
  },
  {
    id: "maxion-it-support",
    company: "Iochpe-Maxion S.A.",
    order: 6,
    messageKey: "Experience.items.maxionItSupport",
  },
] as const;

export type ExperienceEntryId = (typeof experienceEntries)[number]["id"];