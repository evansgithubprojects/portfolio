import Image from "next/image";
import Dock from "@/components/Dock";
import Starfield from "@/components/Starfield";
import { projects } from "@/data/projects";
import headshot from "../../public/headshot.jpg";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <Starfield />
      <main id="top" className={styles.main}>
        <header className={styles.hero}>
          <div>
            <h1 className={styles.title}>Hi, I&apos;m Evan McGhee</h1>
            <p className={styles.subtitle}>
              I build full-stack products that are useful and accessible.
            </p>
            <div className={styles.ctas}>
              <a href="#projects" className={styles.primary}>
                See my work
              </a>
              <a
                href="https://github.com/evansgithubprojects"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondary}
              >
                GitHub ↗
              </a>
            </div>
          </div>
          <Image
            src={headshot}
            alt="Evan McGhee"
            className={styles.avatar}
            sizes="112px"
            placeholder="blur"
            preload
          />
        </header>

        <section className={styles.section}>
          <h2 className={styles.heading}>About</h2>
          <p className={styles.body}>
            What gets me excited about tech is the chance to make something
            that makes people&apos;s lives easier. I like building
            full-stack products that are practical and approachable, and I
            care most about work that lowers barriers instead of adding them.
          </p>
        </section>

        <section id="projects" className={styles.section}>
          <h2 className={styles.heading}>Projects</h2>
          {projects.map((p) => (
            <article key={p.slug} className={styles.project}>
              <a
                href={p.url ?? p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.shot}
              >
                {p.preview.kind === "image" ? (
                  <Image
                    src={p.preview.src}
                    alt={p.preview.alt}
                    sizes="(max-width: 760px) 100vw, 720px"
                    placeholder="blur"
                  />
                ) : (
                  <p.preview.Component />
                )}
              </a>
              <div className={styles.projectHead}>
                <div className={styles.logo} aria-hidden="true">
                  {p.name[0]}
                </div>
                <div>
                  <h3 className={styles.projectName}>
                    {p.name}
                    {p.status && (
                      <span className={styles.status}>{p.status}</span>
                    )}
                  </h3>
                  <p className={styles.meta}>{p.role}</p>
                </div>
              </div>
              <p className={styles.tagline}>{p.tagline}</p>
              <p className={styles.body}>{p.description}</p>
              <ul className={styles.chips}>
                {p.stack.map((t) => (
                  <li key={t} className={styles.chip}>
                    {t}
                  </li>
                ))}
              </ul>
              <div className={styles.links}>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    Visit site ↗
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer">
                    Source on GitHub ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>

        <footer className={styles.footer}>
          © 2026 Evan McGhee
        </footer>
      </main>
      <Dock />
    </>
  );
}
