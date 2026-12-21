import Image from "next/image";
import Link from "next/link";
import { PageHead } from "../../components/sections/PageHead";
import { QuoteBand } from "../../components/sections/QuoteBand";
import styles from "../../components/sections/site.module.css";
import { groups } from "../../content/products";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Products", description: "Shelving systems, pallet racking, cantilever racking, mezzanine floors and storage accessories, supplied and installed in Kuwait.", path: "/products" });

export default function Page() {
  return (
    <>
      <PageHead figure="racking" title="Products" intro="Shelving, racking and structures for offices and warehouses." />
      <section className={styles.section}>
        <ul className={styles.cards}>
          {groups.map((group) => (
            <li key={group.slug} className={group.photo ? "" : styles.plain}>
              {group.photo && (
                <div className={styles.photo}>
                  <Image src={group.photo} alt={group.alt ?? ""} fill sizes="(max-width: 700px) 100vw, 400px" />
                </div>
              )}
              <h2><Link href={`/products/${group.slug}`}>{group.name}</Link></h2>
              <p>{group.text}</p>
              <p>{group.products.map((p) => p.name).join(", ")}</p>
            </li>
          ))}
        </ul>
      </section>
      <QuoteBand />
    </>
  );
}
