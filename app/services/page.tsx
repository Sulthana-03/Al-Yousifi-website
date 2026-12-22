import { Cards, Cta, Section, Steps } from "../../components/inner/Blocks";
import { PageHead } from "../../components/sections/PageHead";
import { services } from "../../content/services";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Racking Design, Supply and Installation in Kuwait", description: "Consultation, design, supply and installation of racking and shelving in Kuwait, and moving, correcting or extending existing systems.", path: "/services" });

export default function Page() {
  return (
    <>
      <PageHead title="Racking design, supply and installation in Kuwait" trail={[["Services", "/services"]]} intro="One company from the first visit to the finished racks, and afterwards." />
      <Section title="Our five-stage service process" tone="dark">
        <Steps items={services.map((s) => [s.name, s.short] as const)} />
      </Section>
      <Section title="Explore our services">
        <Cards items={services.map((s) => ({ href: `/services/${s.slug}`, name: s.name, text: s.heading, photo: s.photo, alt: s.alt }))} />
      </Section>
      <Cta title="Arrange a consultation" />
    </>
  );
}
