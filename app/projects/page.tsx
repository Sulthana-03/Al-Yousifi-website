import { PageHead } from "../../components/PageHead";
import { ProjectList } from "../../components/ProjectList";
import { QuoteBand } from "../../components/QuoteBand";
import styles from "../../components/site.module.css";

export const metadata = { title: "Projects | Al-Yousifi Storage Systems" };

export default function Page() {
  return (
    <>
      <PageHead photo="/photos/stocked-aisle.jpg" title="Projects" intro="Storage work for warehouses, shops and archives in Kuwait." />
      <section className={styles.section}>
        <ProjectList />
      </section>
      <QuoteBand />
    </>
  );
}
