import Image from "next/image";
import { PageHead } from "../../components/sections/PageHead";
import { QuoteBand } from "../../components/sections/QuoteBand";
import styles from "../../components/sections/site.module.css";
import { clients } from "../../content/site";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Clients", description: "Businesses and public bodies in Kuwait that have used Al-Yousifi for racking and shelving.", path: "/clients" });

export default function Page() {
  return (
    <>
      <PageHead photo="/images/photos/warehouse-floor.webp" title="Clients" intro="Organisations we have served." />
      <section className={`${styles.section} ${styles.white}`}>
        <ul className={styles.clients}>
          {clients.map(([file, name]) => (
            <li key={file}>
              <Image src={`/images/clients/${file}.webp`} alt={name} width={160} height={96} />
            </li>
          ))}
        </ul>
      </section>
      <QuoteBand />
    </>
  );
}
