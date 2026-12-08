import Link from "next/link";
import { apps } from "../../content/apps";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import { blockClass } from "./components/shelf";
import site from "./components/site.module.css";
import styles from "./page.module.css";

const holidayLines = ["Holiday edition", "Same shelf, different paint", "Batch 02 is open", "Back to normal on 3 January"];

export default function Home() {
  const count = apps.length;

  return (
    <div className={site.wrap}>

      <SiteHeader />

      <div className={styles.marquee} data-season-note="holidays">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((copy) => (
            <span key={copy} className={styles.marqueeGroup} aria-hidden={copy === 1 ? true : undefined}>
              {holidayLines.map((line) => (
                <span key={line} className={styles.marqueeItem}>{line}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className={styles.hero}>
        <h1 className={styles.headline}>
          A quiet shelf
          <br />
          for small apps.
        </h1>
        <div className={styles.heroFoot}>
          <p className={styles.lede}>
            Independent tools built by people without marketing teams.
            Good ones are hard to find.
          </p>
          <p className={styles.tag}>No rankings. No cut.</p>
        </div>
      </section>

      <section id="batch" className={styles.batch}>
        <div className={styles.batchBar}>
          <h2 className={styles.batchTitle}>Batch 01</h2>
          <span>
            {count} {count === 1 ? "release" : "releases"}
          </span>
        </div>

        <div className={styles.grid}>
          {apps.map((app, i) => {
            const className = `${styles.release} ${blockClass(i)}`;
            const inner = (
              <>
                <span className={styles.releaseMeta}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {app.platform ? <span>{app.platform}</span> : null}
                </span>
                <span className={styles.releaseBody}>
                  <span className={styles.releaseName}>{app.name}</span>
                  <span className={styles.releaseNote}>{app.tagline}</span>
                </span>
              </>
            );
            return app.direct ? (
              <a
                key={app.slug}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {inner}
              </a>
            ) : (
              <Link key={app.slug} href={`/apps/${app.slug}`} className={className}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      <section id="submit" className={styles.submit}>
        <div className={styles.submitText}>
          <p className={styles.submitKicker}>Batch 02 is open</p>
          <h2 className={styles.submitTitle}>Made something small and useful?</h2>
        </div>
        <a href="mailto:hello@oddbatch.app" className={styles.submitButton}>
          hello@oddbatch.app
        </a>
      </section>

      <SiteFooter />

    </div>
  );
}
