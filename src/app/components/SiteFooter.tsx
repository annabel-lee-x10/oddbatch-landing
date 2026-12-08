import Link from "next/link";
import site from "./site.module.css";

export default function SiteFooter() {
  return (
    <footer className={site.footer}>
      <span>Not affiliated with any app listed. Just a shelf.</span>
      <span className={site.footerLinks}>
        <Link href="/privacy">Privacy</Link>
        <span>2026</span>
      </span>
    </footer>
  );
}
