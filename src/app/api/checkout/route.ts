import type Stripe from "stripe";
import { payments, sessionBundle, sessionPlan } from "@/data/tutoring";
import { getPriceIds, stripe } from "@/lib/stripe";

export type CheckoutRequest =
  | { kind: "plan"; frequency: number }
  | { kind: "bundle"; sessions: number };

/** Creates a Stripe Checkout session and returns its URL. */
export async function POST(request: Request) {
  let body: CheckoutRequest;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  try {
    return await createCheckout(body, new URL(request.url).origin);
  } catch (err) {
    // Shows up in the host's function logs (e.g. Vercel → Logs).
    const e = err as { type?: string; message?: string; statusCode?: number };
    console.error("[checkout] failed:", e.type ?? "Error", e.statusCode ?? "", e.message);
    return Response.json({ error: "Checkout unavailable" }, { status: 500 });
  }
}

async function createCheckout(body: CheckoutRequest, origin: string) {
  const prices = await getPriceIds();
  let mode: Stripe.Checkout.SessionCreateParams.Mode;
  let lineItem: { price: string; quantity: number };
  let summary: string;

  // Validate against the site's own options; never trust client quantities.
  if (body.kind === "plan" && Number.isInteger(body.frequency)) {
    const freq = sessionPlan.frequencies[body.frequency];
    if (!freq) return Response.json({ error: "Unknown plan" }, { status: 400 });
    mode = freq.recurring ? "subscription" : "payment";
    lineItem = {
      price: freq.recurring ? prices.biweekly : prices.oneTime,
      quantity: freq.sessionsPerPeriod,
    };
    summary = `Sessions: ${freq.label}`;
  } else if (
    body.kind === "bundle" &&
    Number.isInteger(body.sessions) &&
    body.sessions >= 1 &&
    body.sessions <= sessionBundle.maxSessions
  ) {
    mode = "payment";
    lineItem = { price: prices.oneTime, quantity: body.sessions };
    summary = `Session bundle: ${body.sessions}`;
  } else {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const session = await stripe().checkout.sessions.create({
    mode,
    line_items: [lineItem],
    success_url: `${origin}/booked?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/#tutoring`,
    custom_text: { submit: { message: payments.refundPolicy } },
    metadata: { summary },
    // Tags these sessions in the Stripe Dashboard.
    integration_identifier: "portfolio-tutoring-kqzvmtrw",
    // One-time payments still get a customer, so refunds and the portal work.
    ...(mode === "payment" ? { customer_creation: "always" as const } : {}),
  });

  return Response.json({ url: session.url });
}
