import { Cta, Section } from "../../components/inner/Blocks";
import c from "../../components/inner/inner.module.css";
import { FilterCards } from "../../components/inner/Filters";
import { PageHead } from "../../components/sections/PageHead";
import { projects } from "../../content/site";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Warehouse Racking Projects in Kuwait", description: "Racking and shelving projects for warehouses, retail stores and archives in Kuwait, including work for KGL, Azadea and Kharafi National.", path: "/projects" });

export default function Page() {
  const shown = projects.filter((p) => p.photo);
  return (
    <>
      <PageHead title="Warehouse racking projects in Kuwait" trail={[["Projects", "/projects"]]} intro="Storage work for warehouses, shops and archives in Kuwait." />
      <Section title="Browse completed projects">
        <FilterCards
          label="Filter projects by type"
          filters={["Warehouse", "Retail", "Archive"]}
          items={shown.map((p) => ({ href: `/projects/${p.slug}`, name: p.work, text: p.client, photo: p.photo!, group: p.type ?? "" }))}
        />
      </Section>
      <Section title="More projects" tone="soft">
        <ul className={c.rows}>
          {projects.filter((p) => !p.photo).map((p) => (
            <li key={p.slug}><strong>{p.work}</strong><span>{p.client}</span></li>
          ))}
        </ul>
      </Section>
      <Cta title="Planning a similar storage project?" />
    </>
  );
}
