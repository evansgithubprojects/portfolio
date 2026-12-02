"use client";

import { useState } from "react";
import { formatSessionPrice, sessionPlan } from "@/data/tutoring";
import CheckoutButton from "./CheckoutButton";
import StepSlider from "./StepSlider";
import styles from "./SessionPlanner.module.css";

const { frequencies, billingPeriodWeeks } = sessionPlan;

export default function SessionPlanner() {
  const [index, setIndex] = useState(0);
  const freq = frequencies[index];
  const n = freq.sessionsPerPeriod;

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h3 className={styles.title}>{sessionPlan.title}</h3>
        <span className={styles.duration}>{sessionPlan.duration} each</span>
      </div>
      <p className={styles.body}>{sessionPlan.description}</p>

      <StepSlider
        id="frequency"
        label="How often?"
        options={frequencies.map((f) => f.label)}
        index={index}
        onChange={setIndex}
      />

      <div className={styles.summary}>
        <div>
          <p className={styles.price}>{formatSessionPrice(n)}</p>
          <p className={styles.billing}>
            {freq.recurring
              ? `Billed every ${billingPeriodWeeks} weeks · ${n} session${n > 1 ? "s" : ""}`
              : "One-time payment · 1 session"}
          </p>
        </div>
        <CheckoutButton
          request={{ kind: "plan", frequency: index }}
          label={freq.recurring ? "Subscribe" : "Book & pay"}
        />
      </div>
    </article>
  );
}
