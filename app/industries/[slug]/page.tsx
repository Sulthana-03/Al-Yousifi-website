import { notFound } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import { Cards, Cta, Questions, Section, Split, Steps } from "../../../components/inner/Blocks";
import { PageHead } from "../../../components/sections/PageHead";
import { industries, industryDetails } from "../../../content/industries";
import { allProducts } from "../../../content/products";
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

export default async function Page({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const item = industries.find((i) => i.slug === slug);
  const info = industryDetails[slug];
  if (!item || !info) notFound();

  return (
    <>
      <PageHead title={info.title} intro={item.text} trail={[["Industries", "/industries"], [item.name, `/industries/${slug}`]]}>
        <Button label={info.cta} variant="primary" size="lg" href="/request-a-quote" />
      </PageHead>
      <Split title={info.heading} photo={detailPhoto[slug] ?? item.photo} alt={item.alt}>
        <p>{info.intro}</p>
        <Button label="Talk to us" variant="primary" size="lg" href="/contact" />
      </Split>
      <Section title="Challenges and solutions" tone="dark">
        <Steps items={info.challenges} />
      </Section>
      <Section title="Recommended products" link={["All products", "/products"]}>
        <Cards items={info.products.map((id) => allProducts.find((p) => p.slug === id)!).map((p) => ({ href: `/products/${p.group.slug}/${p.slug}`, name: p.name, text: p.detail.summary, photo: p.photos[0], alt: p.name }))} />
      </Section>
      <Questions items={info.faqs} tone="soft" />
      <Cta title={info.cta} />
    </>
  );
}
