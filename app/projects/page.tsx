import { PageHead } from "../../components/sections/PageHead";
import { ProjectList } from "../../components/sections/ProjectList";
import { QuoteBand } from "../../components/sections/QuoteBand";
import styles from "../../components/sections/site.module.css";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Projects", description: "Racking and shelving projects for warehouses, retail stores and archives in Kuwait, including work for KGL, Azadea and Kharafi National.", path: "/projects" });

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
