import Image from "next/image";
import { PageHead } from "../../components/PageHead";
import { QuoteBand } from "../../components/QuoteBand";
import styles from "../../components/site.module.css";
import { clients } from "../../content/site";

export const metadata = { title: "Clients | Al-Yousifi Storage Systems" };

export default function Page() {
  return (
    <>
      <PageHead photo="/photos/warehouse-floor.jpg" title="Clients" intro="Organisations we have served." />
      <section className={`${styles.section} ${styles.white}`}>
        <ul className={styles.clients}>
          {clients.map(([file, name]) => (
            <li key={file}>
              <Image src={`/clients/${file}.jpg`} alt={name} width={160} height={96} />
            </li>
          ))}
        </ul>
      </section>
      <QuoteBand />
    </>
  );
}
