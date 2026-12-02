// Placeholder content. Set real prices before launch; booking/checkout is not
// wired up yet.

export type TutoringOffer = {
  id: string;
  title: string;
  duration: string;
  price: string;
  description: string;
};

export type SessionFrequency = {
  label: string;
  /** Sessions included in one billing period. */
  sessionsPerPeriod: number;
  recurring: boolean;
};

export const tutoringSubjects: string[] = [
  "Intro to programming",
  "Web development",
  "TypeScript & React",
  "Data structures & algorithms",
  "Debugging & code review",
];

export const sessionPlan = {
  title: "Sessions",
  duration: "60 min",
  description:
    "One-on-one help with a concept, assignment or project, as often as you need it.",
  /** Price per 60-minute session in USD. null shows "$TBD". */
  pricePerSession: null as number | null,
  /** Recurring plans are billed at most once per this many weeks. */
  billingPeriodWeeks: 2,
  frequencies: [
    { label: "One-time", sessionsPerPeriod: 1, recurring: false },
    { label: "Every 2 weeks", sessionsPerPeriod: 1, recurring: true },
    { label: "Weekly", sessionsPerPeriod: 2, recurring: true },
    { label: "Twice a week", sessionsPerPeriod: 4, recurring: true },
  ] satisfies SessionFrequency[],
};

export const tutoringOffers: TutoringOffer[] = [
  {
    id: "intro",
    title: "Intro call",
    duration: "15 min",
    price: "Free",
    description: "Talk through your goals and see if we're a good fit.",
  },
];
