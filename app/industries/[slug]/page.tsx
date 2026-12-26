import { notFound } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import { Cards, Cta, Questions, Section, Split } from "../../../components/inner/Blocks";
import c from "../../../components/inner/inner.module.css";
import { ChallengeCards } from "../../../components/inner/ChallengeCards";
import { PageHead } from "../../../components/sections/PageHead";
import { industries, industryDetails } from "../../../content/industries";
import { allProducts } from "../../../content/products";
import { projects } from "../../../content/site";
import { isLive } from "../../../lib/live";
import { pageMeta } from "../../../lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const info = industryDetails[slug];
  const item = industries.find((i) => i.slug === slug);
  if (!info || !item) return {};
  return pageMeta({ title: info.title, description: info.intro, path: `/industries/${slug}`, image: item.photo });
}

// The list page uses each industry's own picture; here the picture is different from the recommended products' pictures.
const detailPhoto: Record<string, string> = {
  "retail-supermarkets": "/images/home/news-2.webp",
  "archives-records": "/images/home/project-5.webp",
};

// PLACEHOLDERS for layout only, so every case study shows the same four rows.
// These values are samples, not company records. The team must replace them with real details (or add them to the project list in content/site.ts, which then takes priority).
const placeholderFacts: Record<string, { location?: string; size?: string }> = {
  "azadea-pull-bear-basement": { size: "1,200 m²" },
  "international-hospital-archival-storage-room": { location: "Kuwait", size: "300 m²" },
  "sultan-record-management-ahmadiah-project": { location: "Ahmadiah, Kuwait", size: "1,500 m²" },
  "kharafi-national-sulaibiya-project": { size: "8,000 m²" },
};

const list = (a: string[]) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] ?? "this project");

export default async function Page({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const item = industries.find((i) => i.slug === slug);
  const info = industryDetails[slug];
  if (!item || !info) notFound();
  const project = projects.find((x) => x.slug === info.project);
  const systems = (project?.systems ?? []).map((id) => allProducts.find((x) => x.slug === id)!.name);
  const sample = project ? placeholderFacts[project.slug] : undefined;
  const facts = project ? [["Client", project.client], ["Location", project.location ?? sample?.location], ["Size", project.size ?? sample?.size]].filter(([, v]) => v) : [];
  const sectionPhoto = detailPhoto[slug] ?? item.photo;
  // Use the project picture, unless it is the same picture as the first section (then a neutral shelving photo, so no picture repeats).
  const projectPhoto = project?.photo && project.photo !== sectionPhoto ? project.photo : "/images/photos/shelving-hall.webp";

  return (
    <>
      <PageHead title={info.title} intro={item.text} trail={[["Industries", "/industries"], [item.name, `/industries/${slug}`]]}>
        <Button label={info.cta} variant="primary" size="lg" href="/request-a-quote" />
      </PageHead>
      <Split title={info.heading} photo={detailPhoto[slug] ?? item.photo} alt={item.alt}>
        <p>{info.intro}</p>
        <Button label="Talk to us" variant="primary" size="lg" href="/contact" />
      </Split>
      <Section title="Challenges and solutions">
        <ChallengeCards items={info.challenges} />
      </Section>
      {project && (
        <Split eyebrow="Case study" title={`${project.client}: ${project.work}`} photo={projectPhoto} alt="Representative photograph of this kind of storage" tone="soft" flip>
          <p>{`We supplied ${list(systems.map((n) => n.toLowerCase()))} for ${project.client}${project.location ? ` at ${project.location}` : ""}. We planned the layout around the site, the goods and the equipment.`}</p>
          <ul className={c.caseFacts}>
            {facts.map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}
            {systems.length > 0 && <li><span>Systems</span>{systems.join(", ")}</li>}
          </ul>
          <span className={c.caseButtons}>
            {isLive(`/projects/${project.slug}`) && <Button label="Read the project story" variant="primary" size="lg" href={`/projects/${project.slug}`} />}
            <Button label="Request a similar quote" variant={isLive(`/projects/${project.slug}`) ? "secondary" : "primary"} size="lg" href="/request-a-quote" />
          </span>
        </Split>
      )}
      <Section title="Recommended products" link={["All products", "/products"]}>
        <Cards items={info.products.map((id) => allProducts.find((p) => p.slug === id)!).map((p) => ({ href: `/products/${p.group.slug}/${p.slug}`, name: p.name, text: p.detail.summary, photo: p.photos[0], alt: p.name }))} />
      </Section>
      <Questions items={info.faqs} tone="soft" />
      <Cta title={info.cta} />
    </>
  );
}
