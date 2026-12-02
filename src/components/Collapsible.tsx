"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import styles from "./Collapsible.module.css";

type Props = {
  /** The section heading, rendered beside the toggle. */
  heading: ReactNode;
  /** Section id; links to `#${sectionId}` re-open it. */
  sectionId: string;
  children: ReactNode;
};

/**
 * Lets visitors hide a section. The choice is remembered per browser, and
 * any link to the section (hero button, dock) opens it again.
 */
export default function Collapsible({ heading, sectionId, children }: Props) {
  const storageKey = `collapsed:${sectionId}`;
  const contentId = useId();
  const [collapsed, setCollapsed] = useState(false);
  // No animation until the saved state is applied, so it doesn't play on load.
  const [ready, setReady] = useState(false);
  // Clip overflow only while animating or collapsed, so card glows show.
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    // Reading localStorage must wait until after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCollapsed(localStorage.getItem(storageKey) === "1");
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [storageKey]);

  useEffect(() => {
    const openOnLink = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.(`a[href="#${sectionId}"]`);
      if (link) {
        setCollapsed((was) => {
          if (was) setAnimating(true);
          return false;
        });
      }
    };
    document.addEventListener("click", openOnLink);
    return () => document.removeEventListener("click", openOnLink);
  }, [sectionId]);

  const toggle = () => {
    const next = !collapsed;
    setAnimating(true);
    setCollapsed(next);
    localStorage.setItem(storageKey, next ? "1" : "0");
  };

  return (
    <>
      <div className={styles.header}>
        {heading}
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={!collapsed}
          aria-controls={contentId}
          onClick={toggle}
        >
          {collapsed ? "Show" : "Hide"}
          <svg
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={collapsed ? styles.chevronDown : styles.chevron}
            aria-hidden="true"
          >
            <path d="m6 15 6-6 6 6" />
          </svg>
        </button>
      </div>
      <div
        id={contentId}
        className={`${styles.content} ${collapsed ? styles.collapsed : ""} ${ready ? styles.animate : ""}`}
        inert={collapsed}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && e.propertyName === "grid-template-rows")
            setAnimating(false);
        }}
      >
        <div
          className={`${styles.inner} ${collapsed || animating ? styles.clip : ""}`}
        >
          {children}
        </div>
      </div>
    </>
  );
}
