import Image from "next/image";
import Collapsible from "@/components/Collapsible";
import Dock from "@/components/Dock";
import SessionBundle from "@/components/SessionBundle";
import SessionPlanner from "@/components/SessionPlanner";
import Starfield from "@/components/Starfield";
import { projects } from "@/data/projects";
import { tutoringOffers, tutoringSubjects } from "@/data/tutoring";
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
              I build full-stack products and tutor people learning to
              code.
            </p>
            <div className={styles.ctas}>
              <a href="#tutoring" className={styles.primary}>
                Book a tutoring session
              </a>
              <a href="#projects" className={styles.secondary}>
                See my work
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
            full-stack products that are useful, accessible and open, and I
            care most about work that lowers barriers instead of adding them.
            Tutoring comes from the same place: I love the moment code finally
            clicks for someone, and I want that moment to be available to
            anyone who wants it.
          </p>
        </section>

        <section id="tutoring" className={styles.section}>
          <Collapsible
            sectionId="tutoring"
            heading={
              <h2 className={styles.heading}>
                Tutoring
                <span className={styles.headingNote}>
                  <span aria-hidden="true">•</span> Free cancellation
                </span>
              </h2>
            }
          >
            <p className={styles.body}>
              One-on-one programming and computer science help, from your first
              lines of code to building and shipping your own projects.
            </p>
            <ul className={styles.chips}>
              {tutoringSubjects.map((s) => (
                <li key={s} className={styles.chip}>
                  {s}
                </li>
              ))}
            </ul>
            <div className={styles.offers}>
              <SessionPlanner />
              <SessionBundle />
              {tutoringOffers.map((o) => (
                <article key={o.id} className={styles.offer}>
                  <div className={styles.offerInfo}>
                    <div className={styles.offerTop}>
                      <h3 className={styles.offerTitle}>{o.title}</h3>
                      <span className={styles.price}>{o.price}</span>
                      <span className={styles.meta}>{o.duration}</span>
                    </div>
                    <p className={styles.offerBody}>{o.description}</p>
                  </div>
                  {o.bookingUrl ? (
                    <a
                      href={o.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.book} ${styles.bookLive}`}
                    >
                      Book {o.title.toLowerCase()} ↗
                    </a>
                  ) : (
                    <button type="button" className={styles.book} disabled>
                      Coming soon
                    </button>
                  )}
                </article>
              ))}
            </div>
            <p className={styles.note}>
              Recurring plans are billed at most every 2 weeks.
            </p>
          </Collapsible>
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
