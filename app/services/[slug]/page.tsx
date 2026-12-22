import { notFound } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import { Cards, Cta, Questions, Section, Split, Steps } from "../../../components/inner/Blocks";
import { PageHead } from "../../../components/sections/PageHead";
import { allProducts } from "../../../content/products";
import { services } from "../../../content/services";
import { pageMeta } from "../../../lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: s.intro, path: `/services/${slug}`, image: s.photo });
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <>
      <PageHead title={s.title} intro={s.short} trail={[["Services", "/services"], [s.name, `/services/${slug}`]]}>
        <Button label={s.cta} variant="primary" size="lg" href="/request-a-quote" />
      </PageHead>
      <Split title={s.heading} photo={s.photo} alt={s.alt}>
        <p>{s.intro}</p>
        <Button label="Talk to us" variant="primary" size="lg" href="/contact" />
      </Split>
      <Section title="How it works" tone="dark">
        <Steps items={s.steps.map((step) => [step, ""] as const)} />
      </Section>
      <Section title="Related products" link={["All products", "/products"]}>
        <Cards columns={2} items={s.products.map((id) => allProducts.find((p) => p.slug === id)!).map((p) => ({ href: `/products/${p.group.slug}/${p.slug}`, name: p.name, text: p.detail.summary, photo: p.photos[0], alt: p.name }))} />
      </Section>
      <Questions items={s.faqs} tone="soft" />
      <Cta title={s.cta} />
    </>
  );
}
