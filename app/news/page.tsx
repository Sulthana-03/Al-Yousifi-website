import Image from "next/image";
import Link from "next/link";
import { PageHead } from "../../components/sections/PageHead";
import styles from "../../components/sections/site.module.css";
import { news } from "../../content/site";

export const metadata = { title: "News | Al-Yousifi Storage Systems" };

const newsPhotos = ["/images/photos/forklift-aisle.webp", "/images/photos/stocked-aisle.webp", "/images/photos/warehouse-floor.webp"];

export default function Page() {
  return (
    <>
      <PageHead photo="/images/photos/site-walk.webp" title="News" />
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
