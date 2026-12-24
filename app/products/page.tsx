import { Cards, Cta, Section } from "../../components/inner/Blocks";
import { FilterCards } from "../../components/inner/Filters";
import { PageHead } from "../../components/sections/PageHead";
import { allProducts, groups } from "../../content/products";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Warehouse Racking and Shelving Systems in Kuwait", description: "Shelving systems, pallet racking, cantilever racking, mezzanine floors and storage accessories, supplied and installed in Kuwait.", path: "/products" });

// Family cards use their own pictures, so they do not repeat the first product's photo in the list below.
const familyPhoto: Record<string, string> = {
  "shelving-systems": "/images/home/news-2.webp",
  "pallet-racking": "/images/home/news-1.webp",
  "specialised-structures": "/images/home/news-3.webp",
  accessories: "/images/photos/racking-run.webp",
};

export default function Page() {
  const popular = ["medium-duty", "mezzanine", "mobile-shelving"].map((slug) => allProducts.find((p) => p.slug === slug)!);
  return (
    <>
      <PageHead title="Warehouse racking and shelving systems in Kuwait" trail={[["Products", "/products"]]} intro="Four product families, from hand-picked shelving to racking for forklifts." />
      <Section title="Explore product families">
        <Cards columns={4} items={groups.map((g) => ({ href: `/products/${g.slug}`, name: g.name, text: g.text, photo: familyPhoto[g.slug] ?? g.photo!, alt: g.alt }))} />
      </Section>
      <Section title="All products" tone="soft">
        <FilterCards
          search
          label="Filter products by family"
          filters={groups.map((g) => g.name)}
          items={allProducts.map((p) => ({ href: `/products/${p.group.slug}/${p.slug}`, name: p.name, text: p.detail.summary, photo: p.photos[0], alt: p.name, group: p.group.name }))}
        />
      </Section>
      <Section title="Popular products">
        <Cards items={popular.map((p) => ({ href: `/products/${p.group.slug}/${p.slug}`, name: p.name, text: p.detail.summary, photo: p.photos[0], alt: p.name }))} />
      </Section>
      <Cta title="Not sure which system fits your space?" text="Tell us what you store and we will suggest one." />
    </>
  );
}
