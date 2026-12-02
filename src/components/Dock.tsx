"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./Dock.module.css";

const icon = {
  home: <path d="M12 4 21 19H3z" />,
  projects: (
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  ),
  tutoring: (
    <>
      <path d="M2 9 12 4l10 5-10 5z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
      <path d="M22 9v6" />
    </>
  ),
  github: (
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  ),
};

type Section = "top" | "tutoring" | "projects";

type Item = {
  label: string;
  href: string;
  icon: keyof typeof icon;
  section?: Section;
  text?: string;
};

// Order matches the page so the pill moves in the scroll direction.
const navItems: Item[] = [
  { label: "Home", href: "#top", icon: "home", section: "top" },
  {
    label: "Tutoring",
    href: "#tutoring",
    icon: "tutoring",
    section: "tutoring",
    text: "Book",
  },
  { label: "Projects", href: "#projects", icon: "projects", section: "projects" },
];

const githubItem: Item = {
  label: "GitHub",
  href: "https://github.com/evansgithubprojects",
  icon: "github",
};

const tracked: Section[] = ["tutoring", "projects"];

function currentSection(): Section {
  const doc = document.documentElement;
  // At the very bottom, the last section wins even if it's short.
  if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) {
    return tracked[tracked.length - 1];
  }
  const line = window.innerHeight * 0.4;
  let active: Section = "top";
  for (const id of tracked) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= line) active = id;
  }
  return active;
}

function Icon({ name }: { name: keyof typeof icon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icon[name]}
    </svg>
  );
}

export default function Dock() {
  const [active, setActive] = useState<Section>("top");
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const [animate, setAnimate] = useState(false);
  const refs = useRef<Partial<Record<Section, HTMLAnchorElement | null>>>({});

  // Scroll spy, throttled to one check per frame.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(currentSection()));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const measure = useCallback(() => {
    const el = refs.current[active];
    if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
  }, [active]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // Enable transitions only after the first placement so it doesn't slide in.
  useEffect(() => {
    if (pill && !animate) {
      const id = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(id);
    }
  }, [pill, animate]);

  return (
    <nav className={styles.dock} aria-label="Site">
      <span
        className={`${styles.pill} ${animate ? styles.pillAnimate : ""}`}
        style={
          pill
            ? { width: pill.w, transform: `translateX(${pill.x}px)`, opacity: 1 }
            : { opacity: 0 }
        }
        aria-hidden="true"
      />
      {navItems.map((item) => {
        const isActive = item.section === active;
        return (
          <a
            key={item.label}
            ref={(el) => {
              if (item.section) refs.current[item.section] = el;
            }}
            href={item.href}
            className={`${styles.item} ${isActive ? styles.active : ""} ${item.text ? styles.labeled : ""}`}
            aria-label={item.label}
            aria-current={isActive ? "location" : undefined}
            data-label={item.label}
          >
            <Icon name={item.icon} />
            {item.text && <span className={styles.text}>{item.text}</span>}
          </a>
        );
      })}
      <span className={styles.divider} />
      <a
        href={githubItem.href}
        className={styles.item}
        aria-label={githubItem.label}
        data-label={githubItem.label}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon name={githubItem.icon} />
      </a>
    </nav>
  );
}
