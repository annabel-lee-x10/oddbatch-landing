import Link from "next/link";
import { apps } from "../../content/apps";
import ThemeToggle from "./components/ThemeToggle";
import styles from "./page.module.css";

// Each release gets a flat colour block, in shelf order.
const blocks = [styles.blockOrange, styles.blockBlue, styles.blockInk];

export default function Home() {
  const count = apps.length;

  return (
    <div className={styles.wrap}>

      <header className={styles.top}>
        <Link href="/" className={styles.mark}>$oddbatch</Link>
        <nav className={styles.nav}>
          <a href="#batch">Batch 01</a>
          <a href="#submit">Submit</a>
          <ThemeToggle className={styles.toggle} />
        </nav>
      </header>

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
            const className = `${styles.release} ${blocks[i % blocks.length]}`;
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

      <footer className={styles.footer}>
        <span>Not affiliated with any app listed. Just a shelf.</span>
        <span className={styles.footerLinks}>
          <Link href="/privacy">Privacy</Link>
          <span>2026</span>
        </span>
      </footer>

    </div>
  );
}
