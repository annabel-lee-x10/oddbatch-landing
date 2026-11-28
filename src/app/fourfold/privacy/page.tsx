import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../privacy/page.module.css";

export const metadata: Metadata = {
  title: "FourFold Privacy Policy",
  description: "Privacy policy for the FourFold app for iPhone and iPad.",
  alternates: {
    canonical: "https://oddbatch.app/fourfold/privacy",
  },
};

export default function FourFoldPrivacyPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.back}>
          &lt; back to shelf
        </Link>
      </nav>

      <div className={styles.body}>
        <p className={styles.updated}>Last updated: 28 November 2026</p>
        <h1 className={styles.title}>FourFold Privacy Policy</h1>

        <section className={styles.section}>
          <h2 className={styles.heading}>1. Who this covers</h2>
          <p className={styles.text}>
            This policy covers FourFold, a planner app for iPhone and iPad, and is provided by
            FourFold&apos;s developer. Contact:{" "}
            <a href="mailto:hello@oddbatch.app" className={styles.link}>hello@oddbatch.app</a>.
            It is written with reference to Singapore&apos;s Personal Data Protection Act (PDPA)
            and, where applicable, the GDPR.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>2. What we collect</h2>
          <p className={styles.text}>
            Nothing. FourFold has no accounts or logins, no servers of its own, no advertising,
            no analytics, and no tracking. The app does not send your data to us or to anyone
            else.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>3. Calendar and Reminders</h2>
          <p className={styles.text}>
            With your permission, FourFold reads and updates your events and reminders through
            Apple&apos;s Calendar and Reminders on your device. That data stays in Apple&apos;s
            Calendar and Reminders, and syncs only in the ways you have already set up there,
            such as iCloud, under Apple&apos;s own terms. We never receive it. You can turn
            access off at any time in the iOS Settings app.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>4. Data stored on your device</h2>
          <p className={styles.text}>
            FourFold saves your board layout, labels and settings on your device only.
            Deleting the app deletes this data.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>5. Apple</h2>
          <p className={styles.text}>
            FourFold is distributed through Apple&apos;s App Store and TestFlight. If you have
            chosen to share analytics with app developers in your iOS settings, Apple may give
            us crash reports and anonymous usage statistics. These do not identify you. See
            Apple&apos;s privacy policy for details.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>6. Your rights</h2>
          <p className={styles.text}>
            We hold no personal data from the app. If you email us, we keep that
            correspondence only as long as needed to handle your query, and you may ask us to
            delete it at{" "}
            <a href="mailto:hello@oddbatch.app" className={styles.link}>hello@oddbatch.app</a>.
            If you are in the EU or UK, you may complain to your local supervisory authority;
            in Singapore, to the PDPC.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>7. Changes</h2>
          <p className={styles.text}>
            If a future version adds features that handle data differently, such as sync or
            export, this page will be updated before that version is released, with a new date
            at the top.
          </p>
        </section>
      </div>

      <footer className={styles.footer}>
        <span>oddbatch.app</span>
        <span>2026</span>
      </footer>
    </main>
  );
}
