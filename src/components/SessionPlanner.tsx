"use client";

import { useState } from "react";
import { sessionPlan } from "@/data/tutoring";
import styles from "./SessionPlanner.module.css";

const { frequencies, pricePerSession, billingPeriodWeeks } = sessionPlan;

function formatPrice(sessions: number) {
  if (pricePerSession === null) return "$TBD";
  return `$${(pricePerSession * sessions).toLocaleString("en-US")}`;
}

export default function SessionPlanner() {
  const [index, setIndex] = useState(0);
  const freq = frequencies[index];
  const fill = (index / (frequencies.length - 1)) * 100;

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h3 className={styles.title}>{sessionPlan.title}</h3>
        <span className={styles.duration}>{sessionPlan.duration} each</span>
      </div>
      <p className={styles.body}>{sessionPlan.description}</p>

      <label htmlFor="frequency" className={styles.label}>
        How often?
      </label>
      <input
        id="frequency"
        type="range"
        min={0}
        max={frequencies.length - 1}
        step={1}
        value={index}
        onChange={(e) => setIndex(Number(e.target.value))}
        aria-valuetext={freq.label}
        className={styles.slider}
        style={{ "--fill": `${fill}%` } as React.CSSProperties}
      />
      <div className={styles.ticks} aria-hidden="true">
        {frequencies.map((f, i) => (
          <button
            key={f.label}
            type="button"
            tabIndex={-1}
            className={i === index ? styles.tickActive : styles.tick}
            style={{ left: `${(i / (frequencies.length - 1)) * 100}%` }}
            onClick={() => setIndex(i)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={styles.summary}>
        <div>
          <p className={styles.price}>{formatPrice(freq.sessionsPerPeriod)}</p>
          <p className={styles.billing}>
            {freq.recurring
              ? `Billed every ${billingPeriodWeeks} weeks · ${freq.sessionsPerPeriod} session${freq.sessionsPerPeriod > 1 ? "s" : ""}`
              : "One-time payment · 1 session"}
          </p>
        </div>
        {/* TODO: replace with booking/checkout link */}
        <button type="button" className={styles.book} disabled>
          Coming soon
        </button>
      </div>
    </article>
  );
}
