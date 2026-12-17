import Image from "next/image";
import Link from "next/link";
import { PageHead } from "../../components/PageHead";
import styles from "../../components/site.module.css";
import { news } from "../../content/site";

export const metadata = { title: "News | Al-Yousifi Storage Systems" };

const newsPhotos = ["/photos/forklift-aisle.jpg", "/photos/stocked-aisle.jpg", "/photos/warehouse-floor.jpg"];

export default function Page() {
  return (
    <>
      <PageHead photo="/photos/site-walk.jpg" title="News" />
      <section className={styles.section}>
        <ul className={styles.news}>
          {news.map((item, i) => (
            <li key={item.slug}>
              <div className={styles.photo}>
                <Image src={newsPhotos[i]} alt="" fill sizes="(max-width: 900px) 100vw, 380px" />
              </div>
              <p className={styles.note}>{item.label}</p>
              <h2><Link href={`/news/${item.slug}`}>{item.title}</Link></h2>
              <p>{item.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
