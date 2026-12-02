"use client";

import { useState } from "react";
import { formatSessionPrice, sessionBundle, sessionPlan } from "@/data/tutoring";
import CheckoutButton from "./CheckoutButton";
import StepSlider from "./StepSlider";
import styles from "./SessionPlanner.module.css";

const options = Array.from({ length: sessionBundle.maxSessions }, (_, i) =>
  String(i + 1),
);

export default function SessionBundle() {
  const [index, setIndex] = useState(0);
  const n = index + 1;

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h3 className={styles.title}>{sessionBundle.title}</h3>
        <span className={styles.duration}>{sessionPlan.duration} each</span>
      </div>
      <p className={styles.body}>{sessionBundle.description}</p>

      <StepSlider
        id="bundle-size"
        label="How many sessions?"
        options={options}
        index={index}
        onChange={setIndex}
      />

      <div className={styles.summary}>
        <div>
          <p className={styles.price}>{formatSessionPrice(n)}</p>
          <p className={styles.billing}>
            One-time payment · {n} session{n > 1 ? "s" : ""}
          </p>
        </div>
        <CheckoutButton
          request={{ kind: "bundle", sessions: n }}
          label="Book & pay"
        />
      </div>
    </article>
  );
}
