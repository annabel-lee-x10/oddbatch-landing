import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../privacy/page.module.css";

export const metadata: Metadata = {
  title: "Munki Midnight Kitchen Support",
  description: "Help and contact for the Munki Midnight Kitchen game.",
  alternates: {
    canonical: "https://oddbatch.app/munkikitchen/support",
  },
};

export default function MunkiKitchenSupportPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.back}>
          &lt; back to shelf
        </Link>
      </nav>

      <div className={styles.body}>
        <p className={styles.updated}>Last updated: 12 December 2026</p>
        <h1 className={styles.title}>Munki Midnight Kitchen Support</h1>

        <section className={styles.section}>
          <h2 className={styles.heading}>Contact</h2>
          <p className={styles.text}>
            Questions, bugs or ideas: email <a href="mailto:munki.bside.studios@gmail.com" className={styles.link}>munki.bside.studios@gmail.com</a>. Include your device and iOS version if something is not working. In the game, Settings then Contact opens a new email for you.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>How to play</h2>
          <p className={styles.text}>
            Cook dishes on your stoves, then your staff cats carry them to customers. Every dish cooks on a real clock that keeps running while the game is closed, so come back before it burns. Coins buy furniture, recipes, upgrades and more room. Tap Edit to move and rotate furniture; customers need a free seat and staff need a clear path to the table.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>Common questions</h2>
          <p className={styles.text}>
            My dish burned while I was away. Long dishes are best started when you know you will be back in time. Burnt dishes turn into charcoal, which still sells for a few coins.
          </p>
          <p className={styles.text}>
            My progress is not on my other device. Make sure both devices use the same Apple Account with iCloud turned on, then open the game on the device you played last, wait a few seconds, and open it on the other one.
          </p>
          <p className={styles.text}>
            Where are my achievements? Sign in to Game Center in your iOS settings, then open the game and tap Settings, then Game Center.
          </p>
          <p className={styles.text}>
            Sound or music is too loud or too quiet. Open Settings in the game to change Music and Effects, or switch sound off.
          </p>
          <p className={styles.text}>
            I want to start again. Settings, then Reset game, then tap again to confirm. This cannot be undone.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>Privacy</h2>
          <p className={styles.text}>
            See the <Link href="/munkikitchen/privacy" className={styles.link}>Munki Midnight Kitchen privacy policy</Link>. In short: the game collects nothing.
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
