// Tutoring offers. Paid sessions check out through Stripe (see
// src/app/api/checkout/route.ts); the intro call books through Cal.com.

export type TutoringOffer = {
  id: string;
  title: string;
  duration: string;
  price: string;
  description: string;
  /** Booking page. Without one the button shows "Coming soon". */
  bookingUrl?: string;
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
  /**
   * Price per 60-minute session in USD, for display. Stripe charges the
   * prices created by scripts/stripe-setup.mjs; keep the two in sync.
   */
  pricePerSession: 20 as number | null,
  /** Recurring plans are billed at most once per this many weeks. */
  billingPeriodWeeks: 2,
  frequencies: [
    { label: "One-time", sessionsPerPeriod: 1, recurring: false },
    { label: "Every 2 weeks", sessionsPerPeriod: 1, recurring: true },
    { label: "Weekly", sessionsPerPeriod: 2, recurring: true },
    { label: "Twice a week", sessionsPerPeriod: 4, recurring: true },
  ] satisfies SessionFrequency[],
};

export const sessionBundle = {
  title: "Session bundle",
  description:
    "Pay for several sessions up front and book them whenever you need them.",
  maxSessions: 5,
};

/** Total for `sessions` at the per-session rate, or "$TBD" if unset. */
export function formatSessionPrice(sessions: number) {
  const rate = sessionPlan.pricePerSession;
  if (rate === null) return "$TBD";
  return `$${(rate * sessions).toLocaleString("en-US")}`;
}

export const payments = {
  /** Shown on the Stripe checkout page and the confirmation page. */
  refundPolicy:
    "Free cancellation: unused sessions are refunded in full, including when you cancel a plan.",
  /** Stripe customer portal, where subscribers manage or cancel plans. */
  customerPortalUrl: "https://billing.stripe.com/p/login/eVqbJ1gKXc213Zt5OH9R600",
  /** Cal.com event for paid sessions. null: confirmation page says you'll email. */
  paidBookingUrl: "https://cal.com/evan-mcghee-idoort/paid-session" as
    | string
    | null,
};

export const tutoringOffers: TutoringOffer[] = [
  {
    id: "intro",
    title: "Intro call",
    duration: "15 min",
    price: "Free",
    description: "Talk through your goals and see if we're a good fit.",
    bookingUrl: "https://cal.com/evan-mcghee-idoort/intro-call",
  },
];
