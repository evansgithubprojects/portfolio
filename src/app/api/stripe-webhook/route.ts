import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";

/**
 * Stripe webhook. Verifies the signature, then handles payment and
 * subscription events. Payments, renewals and cancellations happen after
 * checkout (and without the customer on the site), so this, not the
 * /booked page, is where follow-up work belongs.
 *
 * Local testing:  stripe listen --forward-to localhost:3000/api/stripe-webhook
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");
  if (!secret || !signature) {
    return new Response("Webhook not configured", { status: 400 });
  }

  let event: Stripe.Event;
  try {
    // Signature checks need the raw body, not parsed JSON.
    event = await stripe().webhooks.constructEventAsync(
      await request.text(),
      signature,
      secret,
    );
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const session = event.data.object;
      if (session.payment_status !== "unpaid") {
        // TODO: notify Evan / send the student scheduling details.
        log("paid", session.id, session.metadata?.summary, session.customer_details?.email);
      }
      break;
    }
    case "checkout.session.async_payment_failed":
      log("payment failed", event.data.object.id);
      break;
    case "invoice.paid":
      log("renewal paid", event.data.object.id);
      break;
    case "invoice.payment_failed":
      // Stripe retries and emails the customer per Billing settings.
      log("renewal failed", event.data.object.id);
      break;
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      log(event.type, event.data.object.id, event.data.object.status);
      break;
    case "charge.refunded":
    case "charge.dispute.created":
    case "radar.early_fraud_warning.created":
      log(event.type, event.data.object.id);
      break;
  }

  return new Response(null, { status: 200 });
}

function log(...parts: unknown[]) {
  console.log("[stripe]", ...parts.filter((p) => p != null));
}
