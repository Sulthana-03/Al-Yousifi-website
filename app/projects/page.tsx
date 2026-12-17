import { PageHead } from "../../components/sections/PageHead";
import { ProjectList } from "../../components/sections/ProjectList";
import { QuoteBand } from "../../components/sections/QuoteBand";
import styles from "../../components/sections/site.module.css";

export const metadata = { title: "Projects | Al-Yousifi Storage Systems" };

export default function Page() {
  return (
    <>
      <PageHead photo="/images/photos/stocked-aisle.webp" title="Projects" intro="Storage work for warehouses, shops and archives in Kuwait." />
      <section className={styles.section}>
        <ProjectList />
      </section>
      <QuoteBand />
    </>
  );
}
