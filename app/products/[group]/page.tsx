import { notFound } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import { Cards, Cta, Questions, Section, Split } from "../../../components/inner/Blocks";
import { UseTabs } from "../../../components/inner/UseTabs";
import { PageHead } from "../../../components/sections/PageHead";
import { categories } from "../../../content/categories";
import { groups } from "../../../content/products";
import { pageMeta } from "../../../lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => groups.map((g) => ({ group: g.slug }));

export async function generateMetadata({ params }: PageProps<"/products/[group]">) {
  const { group } = await params;
  const found = groups.find((g) => g.slug === group);
  if (!found) return {};
  return pageMeta({ title: categories[group].title, description: categories[group].intro, path: `/products/${group}`, image: found.photo });
}

// Used when the first product has only one picture, so the page does not show it twice.
const splitFallback: Record<string, string> = {
  "pallet-racking": "/images/photos/warehouse-aisle.webp",
};

// One picture for each "Where it is used" card, chosen so none repeats on the page.
const usePhotos: Record<string, string[]> = {
  "shelving-systems": ["shelving-hall", "stocked-aisle", "shelf-detail"].map((f) => `/images/photos/${f}.webp`),
  "pallet-racking": ["warehouse-floor", "stocked-aisle", "shelving-hall"].map((f) => `/images/photos/${f}.webp`),
  "specialised-structures": ["forklift-aisle", "warehouse-floor", "/images/home/project-3.webp"].map((f) => (f.startsWith("/") ? f : `/images/photos/${f}.webp`)),
  accessories: ["warehouse-floor", "stocked-aisle", "shelf-detail"].map((f) => `/images/photos/${f}.webp`),
};

export default async function Page({ params }: PageProps<"/products/[group]">) {
  const { group: slug } = await params;
  const group = groups.find((g) => g.slug === slug);
  if (!group) notFound();
  const info = categories[slug];

  return (
    <>
      <PageHead title={info.title} intro={group.text} trail={[["Products", "/products"], [group.name, `/products/${slug}`]]}>
        <Button label="Request a quote" variant="primary" size="lg" href="/request-a-quote" />
      </PageHead>
      <Split title={info.heading} photo={group.products[0].photos[1] ?? splitFallback[slug] ?? group.photo!} alt={group.alt ?? group.name}>
        <p>{info.intro}</p>
        <Button label="Ask which one fits" variant="primary" size="lg" href="/contact" />
      </Split>
      <Section title={`Explore ${group.name.toLowerCase()}`} tone="soft">
        <Cards columns={group.products.length === 3 ? 3 : 4} items={group.products.map((p) => ({ href: `/products/${slug}/${p.slug}`, name: p.name, text: p.detail.summary, photo: p.photos[0], alt: p.name }))} />
      </Section>
      <Section title="Where it is used">
        <UseTabs
          items={info.applications.map(([sector, short, industry, text], i) => ({
            sector,
            text,
            href: `/industries/${industry}`,
            photo: usePhotos[slug]?.[i] ?? group.photo!,
            alt: `${sector}: ${short.toLowerCase()}`,
          }))}
        />
      </Section>
      <Questions items={info.faqs} tone="soft" />
      <Cta title={`Request a ${group.name.toLowerCase()} quotation`} />
    </>
  );
}
