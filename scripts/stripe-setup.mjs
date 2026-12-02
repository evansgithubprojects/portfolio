// Creates the tutoring product and its two prices in whichever Stripe mode
// STRIPE_SECRET_KEY belongs to. Safe to re-run: existing prices are found by
// lookup key and left alone.
//
//   node --env-file=.env.local scripts/stripe-setup.mjs

import Stripe from "stripe";

const UNIT_AMOUNT = 2000; // $20.00 per 60-minute session

const key = process.env.STRIPE_SECRET_KEY;
if (!key) {
  console.error("STRIPE_SECRET_KEY is not set.");
  process.exit(1);
}
const stripe = new Stripe(key);
const mode = /^(sk|rk)_live_/.test(key) ? "LIVE" : "test";

const wanted = [
  {
    lookup_key: "tutoring_session_one_time",
    nickname: "Per session, one-time",
  },
  {
    lookup_key: "tutoring_session_biweekly",
    nickname: "Per session, billed every 2 weeks",
    recurring: { interval: "week", interval_count: 2 },
  },
];

const existing = await stripe.prices.list({
  lookup_keys: wanted.map((w) => w.lookup_key),
  expand: ["data.product"],
});

let product = existing.data[0]?.product;
if (!product) {
  product = await stripe.products.create({
    name: "Tutoring session (60 min)",
    description: "One-on-one programming and computer science tutoring.",
  });
  console.log(`Created product ${product.id}`);
}

for (const w of wanted) {
  const found = existing.data.find((p) => p.lookup_key === w.lookup_key);
  if (found) {
    console.log(`Exists  ${w.lookup_key}: ${found.id} ($${found.unit_amount / 100})`);
    continue;
  }
  const price = await stripe.prices.create({
    product: typeof product === "string" ? product : product.id,
    currency: "usd",
    unit_amount: UNIT_AMOUNT,
    lookup_key: w.lookup_key,
    nickname: w.nickname,
    ...(w.recurring ? { recurring: w.recurring } : {}),
  });
  console.log(`Created ${w.lookup_key}: ${price.id} ($${UNIT_AMOUNT / 100})`);
}

console.log(`Done (${mode} mode).`);
