import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../privacy/page.module.css";

export const metadata: Metadata = {
  title: "Where's Munki Support",
  description: "Help and contact for the Where's Munki game.",
  alternates: {
    canonical: "https://oddbatch.app/wheresmunki/support",
  },
};

export default function WheresMunkiSupportPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.back}>
          &lt; back to shelf
        </Link>
      </nav>

      <div className={styles.body}>
        <p className={styles.updated}>Last updated: 6 December 2026</p>
        <h1 className={styles.title}>Where&apos;s Munki Support</h1>

        <section className={styles.section}>
          <h2 className={styles.heading}>Contact</h2>
          <p className={styles.text}>
            Questions, bugs or a leaderboard name to report: email <a href="mailto:wheresmunki@oddbatch.app" className={styles.link}>wheresmunki@oddbatch.app</a>. Include your device and iOS version if something is not working.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>How to play</h2>
          <p className={styles.text}>
            Munki, a small golden cat, is hiding somewhere in each scene. Tap her when you spot her. Fewer tries and more time left give a higher score.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>Common questions</h2>
          <p className={styles.text}>
            The game will not load a ranked game. Ranked modes and the leaderboard need an internet connection. Without one, the game still plays. If the connection drops during a ranked game, the score is kept on your device and sent when you are back online.
          </p>
          <p className={styles.text}>
            My progress is gone. Progress is saved on the device. It does not move between devices or between the app and the website.
          </p>
          <p className={styles.text}>
            How do I play with friends? Choose Challenge, then share the room link or QR code. Friends can join from the app or from wheresmunki.oddbatch.app.
          </p>
          <p className={styles.text}>
            Haptics or sound are off. Open the More menu on the main screen and switch them on.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>Privacy</h2>
          <p className={styles.text}>
            See the <Link href="/wheresmunki/privacy" className={styles.link}>Where&apos;s Munki privacy policy</Link>.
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
