import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../privacy/page.module.css";

export const metadata: Metadata = {
  title: "Munki Midnight Kitchen Privacy Policy",
  description: "Privacy policy for the Munki Midnight Kitchen game for iPhone and iPad.",
  alternates: {
    canonical: "https://oddbatch.app/munkikitchen/privacy",
  },
};

export default function MunkiKitchenPrivacyPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.back}>
          &lt; back to shelf
        </Link>
      </nav>

      <div className={styles.body}>
        <p className={styles.updated}>Last updated: 12 December 2026</p>
        <h1 className={styles.title}>Munki Midnight Kitchen Privacy Policy</h1>

        <section className={styles.section}>
          <h2 className={styles.heading}>1. Who this covers</h2>
          <p className={styles.text}>
            This policy covers Munki Midnight Kitchen, a cat café game for iPhone and iPad, and is provided by its developer, Munki B-Side Studios. Contact: <a href="mailto:munki.bside.studios@gmail.com" className={styles.link}>munki.bside.studios@gmail.com</a>. It is written with reference to Singapore&apos;s Personal Data Protection Act (PDPA) and, where applicable, the GDPR.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>2. What we collect</h2>
          <p className={styles.text}>
            Nothing. The game has no accounts, no advertising, no analytics, no tracking and no online features of its own. It does not send any data to us or to anyone else.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>3. Data stored on your device</h2>
          <p className={styles.text}>
            Your café, coins, recipes, staff, cooking timers and settings are saved on your device. Deleting the app deletes them. The game plays fully offline.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>4. iCloud</h2>
          <p className={styles.text}>
            If you are signed in to iCloud, the game keeps a copy of your save in your own iCloud account, so your café follows you between your iPhone and iPad. That copy is stored by Apple under your Apple Account. We cannot see or reach it. You can turn this off for the app in your iOS iCloud settings.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>5. Game Center</h2>
          <p className={styles.text}>
            If you use Game Center, your achievements and leaderboard scores are sent to Apple&apos;s Game Center under your Game Center profile, as Apple describes in its own privacy policy. Leaderboards show your Game Center nickname to other players. We do not receive your Apple Account details.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>6. Apple</h2>
          <p className={styles.text}>
            Munki Midnight Kitchen is distributed through Apple&apos;s App Store and TestFlight. If you have chosen to share analytics with app developers in your iOS settings, Apple may give us crash reports and anonymous usage statistics. These do not identify you.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>7. Children</h2>
          <p className={styles.text}>
            The game is suitable for all ages and does not collect personal data from anyone, including children.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>8. Contact and your rights</h2>
          <p className={styles.text}>
            If you write to us at <a href="mailto:munki.bside.studios@gmail.com" className={styles.link}>munki.bside.studios@gmail.com</a>, we use your message and address only to reply, and delete them when the matter is closed. We respond within 30 days. If you are in the EU or UK, you may complain to your local supervisory authority; in Singapore, to the PDPC.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>9. Changes</h2>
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
