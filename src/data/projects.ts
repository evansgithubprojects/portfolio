import type { ComponentType } from "react";
import type { StaticImageData } from "next/image";
import IdaGraph from "@/components/IdaGraph";
import breakEverythingShot from "../../public/projects/breakeverything.png";

type Preview =
  | { kind: "image"; src: StaticImageData; alt: string }
  | { kind: "component"; Component: ComponentType };

export type Project = {
  slug: string;
  name: string;
  /** Shown as a badge next to the name, e.g. "Concept". */
  status?: string;
  tagline: string;
  description: string;
  role: string;
  /** Live site. Omit for projects that aren't publicly launched. */
  url?: string;
  repo?: string;
  stack: string[];
  preview: Preview;
};

export const projects: Project[] = [
  {
    slug: "break-everything",
    name: "Break Everything",
    tagline: "Break software costs, not your budget.",
    description:
      "A curated directory of free software tools for students. Open source first. Completely free.",
    role: "Solo creator",
    url: "https://breakeverything.org",
    repo: "https://github.com/break-everything/break-everything",
    stack: ["Next.js", "TypeScript", "Vercel", "Jira Service Management"],
    preview: {
      kind: "image",
      src: breakEverythingShot,
      alt: "Break Everything homepage showing the hero and tool stats",
    },
  },
  {
    slug: "ida",
    name: "Ida",
    status: "Concept",
    tagline: "Watch your events connect.",
    description:
      "A concept for making event-driven architectures easy to follow. Ida records every event in a time window, maps which event caused which, and replays the timeline so you can watch pathways light up as events fire. It also flags suspected corrupt payloads before they reach external systems.",
    role: "Solo creator",
    repo: "https://github.com/evansgithubprojects/ida",
    stack: ["TypeScript", "Node.js", "Hono", "Postgres", "Supabase", "Vite"],
    preview: { kind: "component", Component: IdaGraph },
  },
];
