import Image from "next/image";
import { PageHead } from "../../components/sections/PageHead";
import { QuoteBand } from "../../components/sections/QuoteBand";
import styles from "../../components/sections/site.module.css";
import { process } from "../../content/site";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Services", description: "Consultation, design, supply and installation of racking and shelving in Kuwait, and moving, correcting or extending existing systems.", path: "/services" });

const after = [
  ["Shifting", "Moving an existing system to a new place."],
  ["Rectification", "Putting right a system that needs correction."],
  ["Add-ons", "Extending a system as your needs grow."],
];

export default function Page() {
  return (
    <>
      <PageHead photo="/images/photos/forklift-aisle.webp" title="Services" intro="We plan, design, supply and install storage systems for offices and warehouses." />
      <section className={styles.section}>
        <h2>From first visit to finished racks</h2>
        <ol className={styles.process}>
          {process.map((step) => (
            <li key={step.name}>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={`${styles.section} ${styles.white}`}>
        <h2>After installation</h2>
        <ul className={styles.cards}>
          {after.map(([name, text]) => (
            <li key={name} className={styles.plain}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.section}>
        <div className={styles.feature}>
          <div className={styles.photo}>
            <Image src="/images/photos/drawing-table.webp" alt="Two people going over a floor plan" fill sizes="(max-width: 900px) 100vw, 560px" />
          </div>
          <div>
            <h2>Designed around your building</h2>
            <p>
              Our crew can take measurements on site, so obstructions are solved before installation begins. Engineers
              use computer-aided design to lay out a system that fits your budget and can grow later.
            </p>
          </div>
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
