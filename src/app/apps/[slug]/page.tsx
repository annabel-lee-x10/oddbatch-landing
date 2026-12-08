import { notFound } from "next/navigation";
import Link from "next/link";
import { apps } from "../../../../content/apps";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { blockClass } from "../../components/shelf";
import site from "../../components/site.module.css";
import styles from "./app.module.css";

export function generateStaticParams() {
  return apps.filter((app) => !app.direct).map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = apps.find((a) => a.slug === slug);
  if (!app) return {};
  return {
    title: `${app.name} · oddbatch`,
    description: app.tagline,
  };
}

export default async function AppPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = apps.findIndex((a) => a.slug === slug && !a.direct);
  if (index === -1) notFound();
  const app = apps[index];
  const number = String(index + 1).padStart(2, "0");

  return (
    <div className={site.wrap}>
      <SiteHeader />

      <main className={styles.entry}>
        <div className={styles.entryBar}>
          <Link href="/#batch" className={styles.back}>
            &lt; Batch 01
          </Link>
          <span>Release {number}</span>
        </div>

        <h1 className={styles.name}>{app.name}</h1>

        <section className={`${styles.block} ${blockClass(index)}`}>
          <span className={styles.blockMeta}>
            <span>{number}</span>
            <span className={styles.blockTags}>
              {app.category ? <span>{app.category}</span> : null}
              {app.platform ? <span>{app.platform}</span> : null}
            </span>
          </span>
          <span className={styles.blockBody}>
            <p className={styles.tagline}>{app.tagline}</p>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.visit}
            >
              Visit {app.name}
            </a>
          </span>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
