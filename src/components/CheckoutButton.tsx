"use client";

import { useState } from "react";
import type { CheckoutRequest } from "@/app/api/checkout/route";
import { startCheckout } from "@/lib/checkout";
import styles from "./SessionPlanner.module.css";

export default function CheckoutButton({
  request,
  label,
}: {
  request: CheckoutRequest;
  label: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const onClick = async () => {
    setLoading(true);
    setError(false);
    try {
      await startCheckout(request);
    } catch {
      setError(true);
      setLoading(false);
    }
  };

  return (
    <div className={styles.checkout}>
      <button
        type="button"
        className={styles.pay}
        onClick={onClick}
        disabled={loading}
        aria-busy={loading}
      >
        {loading ? "Opening checkout…" : label}
      </button>
      {error && (
        <p className={styles.error} role="alert">
          Couldn&apos;t open checkout. Please try again.
        </p>
      )}
    </div>
  );
}
