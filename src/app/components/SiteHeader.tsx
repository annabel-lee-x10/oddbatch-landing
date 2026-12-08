import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import site from "./site.module.css";

export default function SiteHeader() {
  return (
    <header className={site.top}>
      <Link href="/" className={site.mark}>$oddbatch</Link>
      <nav className={site.nav}>
        <Link href="/#batch">Batch 01</Link>
        <Link href="/#submit">Submit</Link>
        <ThemeToggle className={site.toggle} />
      </nav>
    </header>
  );
}
