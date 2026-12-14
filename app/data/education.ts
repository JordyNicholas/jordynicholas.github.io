export type EducationEntry = {
  id: string;
  order: number;
  /** Prefix for next-intl keys, e.g. `Education.items.pucMinas`. */
  messageKey: `Education.items.${string}`;
};

export const educationEntries: readonly EducationEntry[] = [
  {
    id: "puc-minas",
    order: 1,
    messageKey: "Education.items.pucMinas",
  },
  {
    id: "unisal",
    order: 2,
    messageKey: "Education.items.unisal",
  },
  {
    id: "bayswater",
    order: 3,
    messageKey: "Education.items.bayswater",
  },
  {
    id: "etec",
    order: 4,
    messageKey: "Education.items.etec",
  },
] as const;

export type EducationEntryId = (typeof educationEntries)[number]["id"];