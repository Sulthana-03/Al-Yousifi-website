import { Cards, Cta, Section, Split } from "../../components/inner/Blocks";
import c from "../../components/inner/inner.module.css";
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
      <Split title="Solutions built around your operations" photo="/images/photos/forklift-aisle.webp" alt="A forklift working in a racked warehouse aisle" tone="soft">
        <ol className={c.how}>
          <li><strong>Tell us what you store</strong><span>The goods you hold, and how you move and pick them.</span></li>
          <li><strong>We measure your site</strong><span>We plan the layout by computer, so the system fits your space.</span></li>
          <li><strong>We supply and install</strong><span>The racking or shelving that suits your sector, ready to use.</span></li>
        </ol>
      </Split>
      <Cta title="Discuss your industry requirements" />
    </>
  );
}
