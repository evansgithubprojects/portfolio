import type { CheckoutRequest } from "@/app/api/checkout/route";

/** Asks the server for a Stripe Checkout URL and goes there. */
export async function startCheckout(request: CheckoutRequest) {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  const data: { url?: string; error?: string } = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) throw new Error(data.error ?? "Checkout failed");
  window.location.assign(data.url);
}
