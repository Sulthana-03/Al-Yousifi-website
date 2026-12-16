import Image from "next/image";
import { Certificates } from "../../components/Certificates";
import { PageHead } from "../../components/PageHead";
import { QuoteBand } from "../../components/QuoteBand";
import styles from "../../components/site.module.css";

export const metadata = { title: "About | Al-Yousifi Storage Systems" };

const blocks = [
  ["Our history", "Adel Easa Al-Yousifi established Al-Yousifi General Trading & Contracting Co. in 1984 to meet a need for a high-quality supplier of general products. The company soon moved into government tendering and won many competitive tenders."],
  ["Mission and vision", "To invest actively while keeping the highest standards of ethics and professionalism, using our chosen business areas to create value for everyone involved."],
  ["Social responsibility", "We believe every business should be charitable and supportive to all its stakeholders."],
  ["Part of a group", "The company belongs to the Easa Husain Al-Yousifi & Sons group, whose founder opened his first business in Kuwait in 1952."],
];

const pictures = [
  ["/photos/kuwait.jpg", "Kuwait Towers in the evening"],
  ["/photos/drawing-table.jpg", "Two people going over a floor plan"],
  ["/photos/warehouse-floor.jpg", "A large warehouse floor with rows of racking"],
  ["/photos/site-walk.jpg", "Two people walking through a warehouse"],
];

export default function Page() {
  return (
    <>
      <PageHead photo="/photos/shelf-detail.jpg" title="About us" intro="A Kuwaiti company established in 1984." />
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
