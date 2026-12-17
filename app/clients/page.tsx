import Image from "next/image";
import { PageHead } from "../../components/sections/PageHead";
import { QuoteBand } from "../../components/sections/QuoteBand";
import styles from "../../components/sections/site.module.css";
import { clients } from "../../content/site";

export const metadata = { title: "Clients | Al-Yousifi Storage Systems" };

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
