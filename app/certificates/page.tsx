import { Cta, Section } from "../../components/inner/Blocks";
import { Certificates } from "../../components/sections/Certificates";
import { PageHead } from "../../components/sections/PageHead";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Certificates and Quality Standards", description: "Certificates issued to Rosss S.p.A. of Italy, and how Al-Yousifi plans and installs storage systems in Kuwait.", path: "/certificates" });

export default function Page() {
  return (
    <>
      <PageHead title="Certificates and quality standards" trail={[["Certificates", "/certificates"]]} intro="Documents for the storage systems of Rosss S.p.A. of Italy." />
      <Section title="Certificates" text="Issued to our manufacturer, Rosss S.p.A. Select one to read it.">
        <Certificates />
      </Section>
      <Cta title="Ask our team about project requirements" />
    </>
  );
}
