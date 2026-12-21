import Image from "next/image";
import { Certificates } from "../../components/sections/Certificates";
import { PageHead } from "../../components/sections/PageHead";
import { QuoteBand } from "../../components/sections/QuoteBand";
import styles from "../../components/sections/site.module.css";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "About", description: "Al-Yousifi General Trading & Contracting Co. was established in Kuwait in 1984 by Adel Easa Al-Yousifi and is part of the Easa Husain Al-Yousifi & Sons group. We design, supply and install racking and shelving.", path: "/about" });

const blocks = [
  ["Our history", "Adel Easa Al-Yousifi established Al-Yousifi General Trading & Contracting Co. in 1984 to meet a need for a high-quality supplier of general products. The company soon moved into government tendering and won many competitive tenders."],
  ["Mission and vision", "To invest actively while keeping the highest standards of ethics and professionalism, using our chosen business areas to create value for everyone involved."],
  ["Social responsibility", "We believe every business should be charitable and supportive to all its stakeholders."],
  ["Part of a group", "The company belongs to the Easa Husain Al-Yousifi & Sons group."],
];

const pictures = [
  ["/images/photos/kuwait.webp", "Kuwait Towers in the evening"],
  ["/images/photos/drawing-table.webp", "Two people going over a floor plan"],
  ["/images/photos/warehouse-floor.webp", "A large warehouse floor with rows of racking"],
  ["/images/photos/site-walk.webp", "Two people walking through a warehouse"],
];

export default function Page() {
  return (
    <>
      <PageHead photo="/images/photos/shelf-detail.webp" title="About us" intro="A Kuwaiti company established in 1984." />
      {blocks.map(([title, text], i) => (
        <section key={title} className={`${styles.section} ${i % 2 ? styles.white : ""}`}>
          <div className={styles.feature}>
            <div>
              <h2>{title}</h2>
              <p className={i === 0 ? styles.ragged : undefined}>{text}</p>
            </div>
            <div className={`${styles.photo} ${i % 2 ? styles.first : ""}`}>
              <Image src={pictures[i][0]} alt={pictures[i][1]} fill sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
        </section>
      ))}
      <section id="certificates" className={styles.section}>
        <h2>Certificates</h2>
        <p>These certificates are issued to Rosss S.p.A. of Italy. Select one to read it.</p>
        <Certificates />
      </section>
      <QuoteBand />
    </>
  );
}
