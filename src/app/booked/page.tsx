import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Starfield from "@/components/Starfield";
import { payments, tutoringOffers } from "@/data/tutoring";
import { stripe } from "@/lib/stripe";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "You're booked — Evan McGhee",
  robots: { index: false },
};

/** Display only: fulfillment happens in the webhook, not here. */
async function loadSession(id: string | undefined) {
  if (!id?.startsWith("cs_")) return null;
  try {
    return await stripe().checkout.sessions.retrieve(id);
  } catch {
    return null;
  }
}

export default function Booked({ searchParams }: PageProps<"/booked">) {
  return (
    <>
      <Starfield />
      <main className={styles.main}>
        {/* Reads the URL and Stripe at request time, so it streams in. */}
        <Suspense
          fallback={<h1 className={styles.title}>Confirming your payment…</h1>}
        >
          <Confirmation searchParams={searchParams} />
        </Suspense>
        <Link href="/" className={styles.back}>
          ← Back to home
        </Link>
      </main>
    </>
  );
}

async function Confirmation({
  searchParams,
}: Pick<PageProps<"/booked">, "searchParams">) {
  const { session_id } = await searchParams;
  const session = await loadSession(
    typeof session_id === "string" ? session_id : undefined,
  );
  const paid = session && session.payment_status !== "unpaid";
  const isPlan = session?.mode === "subscription";
  const email = session?.customer_details?.email;
  const intro = tutoringOffers.find((o) => o.id === "intro");

  return (
    <>
      {paid && (
        <div className={styles.check} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </div>
      )}
        <h1 className={styles.title}>
          {paid ? "You're booked!" : "Thanks for stopping by"}
        </h1>

        {paid ? (
          <>
            <p className={styles.lead}>
              Payment received
              {session.metadata?.summary ? ` for ${session.metadata.summary}` : ""}.
              {email ? ` A receipt is on its way to ${email}.` : ""}
            </p>

            <section className={styles.card}>
              <h2 className={styles.cardTitle}>Next: pick a time</h2>
              {payments.paidBookingUrl ? (
                <>
                  <p className={styles.body}>
                    Choose a time for your first session.
                  </p>
                  <a
                    href={payments.paidBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.primary}
                  >
                    Schedule a session ↗
                  </a>
                </>
              ) : (
                <p className={styles.body}>
                  I&apos;ll email you to set up a time for your first session.
                </p>
              )}
            </section>

            {isPlan && (
              <section className={styles.card}>
                <h2 className={styles.cardTitle}>Managing your plan</h2>
                <p className={styles.body}>
                  Change your payment method or cancel anytime from the billing
                  portal. Sign in with the email you used at checkout.
                </p>
                <a
                  href={payments.customerPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondary}
                >
                  Open billing portal ↗
                </a>
              </section>
            )}

            <p className={styles.policy}>{payments.refundPolicy}</p>
          </>
        ) : (
          <p className={styles.lead}>
            I couldn&apos;t find a completed payment for this page. If you were
            charged, your receipt email has the details.
            {intro?.bookingUrl && (
              <>
                {" "}
                Not sure where to start?{" "}
                <a href={intro.bookingUrl} className={styles.inline}>
                  Book a free intro call
                </a>
                .
              </>
            )}
          </p>
        )}
    </>
  );
}
