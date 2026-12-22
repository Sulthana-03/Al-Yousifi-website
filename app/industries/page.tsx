import { Cards, Cta, Section } from "../../components/inner/Blocks";
import { PageHead } from "../../components/sections/PageHead";
import { industries, industryDetails } from "../../content/industries";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Storage Solutions for Industries in Kuwait", description: "Racking and shelving for warehouses, retail stores, hospitals, archives, government and education in Kuwait.", path: "/industries" });

export default function Page() {
  return (
    <>
      <PageHead title="Storage solutions for industries in Kuwait" trail={[["Industries", "/industries"]]} intro="Choose your sector to see the challenges we plan for and the systems that suit them." />
      <Section title="Industries we serve">
        <Cards items={industries.map((i) => ({ href: `/industries/${i.slug}`, name: i.name, text: industryDetails[i.slug].heading, photo: i.photo, alt: i.alt }))} />
      </Section>
      <Cta title="Discuss your industry requirements" />
    </>
  );
}
