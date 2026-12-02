// Server-only: never import this from a client component.
import Stripe from "stripe";

let client: Stripe | null = null;

/** Lazily created so builds don't need the key. */
export function stripe() {
  if (!client) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
    client = new Stripe(key);
  }
  return client;
}

export const PRICE_KEYS = {
  oneTime: "tutoring_session_one_time",
  biweekly: "tutoring_session_biweekly",
} as const;

let priceIds: Record<keyof typeof PRICE_KEYS, string> | null = null;

/** Price ids looked up by lookup key (created by scripts/stripe-setup.mjs). */
export async function getPriceIds() {
  if (priceIds) return priceIds;
  const { data } = await stripe().prices.list({
    lookup_keys: Object.values(PRICE_KEYS),
    active: true,
  });
  const find = (k: string) => {
    const price = data.find((p) => p.lookup_key === k);
    if (!price) throw new Error(`Stripe price "${k}" not found; run scripts/stripe-setup.mjs`);
    return price.id;
  };
  priceIds = { oneTime: find(PRICE_KEYS.oneTime), biweekly: find(PRICE_KEYS.biweekly) };
  return priceIds;
}
