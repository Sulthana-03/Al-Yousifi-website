import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@astryxdesign/core/Button";
import h from "../../../app/home.module.css";
import { Cards, Cta, Section } from "../../../components/inner/Blocks";
import c from "../../../components/inner/inner.module.css";
import { PageHead } from "../../../components/sections/PageHead";
import { allProducts } from "../../../content/products";
import { projects } from "../../../content/site";
import { pageMeta } from "../../../lib/seo";

// Only projects with a picture have a page of their own.
const pages = projects.filter((p) => p.photo);

export const dynamicParams = false;
export const generateStaticParams = () => pages.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = pages.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: `${p.client}: ${p.work}`, description: `${p.work} for ${p.client}, from the project list of Al-Yousifi, racking and shelving in Kuwait.`, path: `/projects/${slug}`, image: p.photo });
}

export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = pages.find((x) => x.slug === slug);
  if (!p) notFound();
  const facts = [["Client", p.client], ["Project", p.work], ["Location", p.location], ["Type", p.type], ["Size", p.size]].filter(([, v]) => v);
  const systems = (p.systems ?? []).map((id) => allProducts.find((x) => x.slug === id)!);

  return (
    <>
      <PageHead title={`${p.client}: ${p.work}`} trail={[["Projects", "/projects"], [p.work, `/projects/${slug}`]]} />
      <section className={h.section}>
        <div className={h.split} style={{ alignItems: "start" }}>
          <div>
            <div className={h.frame}>
              <Image src={p.photo!} alt="Representative photograph of this kind of storage" fill priority sizes="(max-width: 900px) 100vw, 560px" />
            </div>
            <p className={c.note}>Representative photograph.</p>
          </div>
          <div>
            <h2 className={h.title}>Project facts</h2>
            <dl className={c.facts}>
              {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <Button label="Request a similar quote" variant="primary" size="lg" href="/request-a-quote" />
          </div>
        </div>
      </section>
      {systems.length > 0 && (
        <Section title="Systems suited to this kind of space" tone="soft" link={["All products", "/products"]}>
          <Cards items={systems.map((s) => ({ href: `/products/${s.group.slug}/${s.slug}`, name: s.name, text: s.detail.summary, photo: s.photos[0], alt: s.name }))} />
        </Section>
      )}
      <Cta title="Discuss a similar project" />
    </>
  );
}
