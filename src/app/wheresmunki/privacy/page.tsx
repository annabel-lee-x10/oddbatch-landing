import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../privacy/page.module.css";

export const metadata: Metadata = {
  title: "Where's Munki Privacy Policy",
  description: "Privacy policy for the Where's Munki game for iPhone, iPad and the web.",
  alternates: {
    canonical: "https://oddbatch.app/wheresmunki/privacy",
  },
};

export default function WheresMunkiPrivacyPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.back}>
          &lt; back to shelf
        </Link>
      </nav>

      <div className={styles.body}>
        <p className={styles.updated}>Last updated: 6 December 2026</p>
        <h1 className={styles.title}>Where&apos;s Munki Privacy Policy</h1>

        <section className={styles.section}>
          <h2 className={styles.heading}>1. Who this covers</h2>
          <p className={styles.text}>
            This policy covers Where&apos;s Munki, a find-the-cat game for iPhone and iPad and on the web at wheresmunki.oddbatch.app, and is provided by its developer. Contact: <a href="mailto:wheresmunki@oddbatch.app" className={styles.link}>wheresmunki@oddbatch.app</a>. It is written with reference to Singapore&apos;s Personal Data Protection Act (PDPA) and, where applicable, the GDPR.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>2. What we collect</h2>
          <p className={styles.text}>
            The app has no accounts, no advertising, no analytics and no tracking. It collects only what the online features need:
          </p>
          <p className={styles.text}>
            Leaderboard. When you save a score, the game sends the nickname you type, your score and game stats, and a random ID created on your device the first time you save. The random ID keeps one best score per device. It is not linked to your name, email or Apple account. Nicknames and scores are shown publicly on the leaderboard.
          </p>
          <p className={styles.text}>
            Ranked games. To check scores fairly, ranked games are created by our server and each tap is checked there. These records hold the game, the taps and the time, not who you are.
          </p>
          <p className={styles.text}>
            Challenge rooms. Playing with friends connects through Ably, a real-time messaging service, using a random ID for the session. Nothing is kept after the room closes.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>3. Data stored on your device</h2>
          <p className={styles.text}>
            Your progress, stars, streaks, costumes and settings are saved on your device. Deleting the app deletes them. The game plays offline without sending anything.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>4. Service providers</h2>
          <p className={styles.text}>
            The game&apos;s server runs on Vercel. Leaderboard and game records are stored with Supabase. Upstash keeps short-lived counters by IP address to stop abuse, which expire within minutes. Ably carries Challenge room messages. Each processes data on our behalf under its own terms.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>5. Apple</h2>
          <p className={styles.text}>
            Where&apos;s Munki is distributed through Apple&apos;s App Store and TestFlight. If you have chosen to share analytics with app developers in your iOS settings, Apple may give us crash reports and anonymous usage statistics. These do not identify you.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>6. Children</h2>
          <p className={styles.text}>
            The game is suitable for all ages and does not knowingly collect personal data from children. Leaderboard nicknames are filtered for offensive words. Please do not use your real name as a nickname.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>7. Retention and your rights</h2>
          <p className={styles.text}>
            Leaderboard entries are kept while the leaderboard runs. To remove a nickname or score, or to report a name, email <a href="mailto:wheresmunki@oddbatch.app" className={styles.link}>wheresmunki@oddbatch.app</a> with the nickname and the date. We respond within 30 days. If you are in the EU or UK, you may complain to your local supervisory authority; in Singapore, to the PDPC.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>8. Changes</h2>
          <p className={styles.text}>
            If a future version handles data differently, this page will be updated before that version is released, with a new date at the top.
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
