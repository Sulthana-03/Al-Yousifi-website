import type { Metadata } from "next";
import { Button } from "@astryxdesign/core/Button";
import { Cards, Section } from "../../components/inner/Blocks";
import { PageHead } from "../../components/sections/PageHead";

export const metadata: Metadata = { title: "Request received | Al-Yousifi Storage Systems", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <>
      <PageHead title="Thank you for your enquiry" trail={[["Thank you", "/thank-you"]]} intro="Your request has been received. Our team will contact you about your project.">
        <Button label="Return to home" variant="primary" size="lg" href="/" />
      </PageHead>
      <Section title="Continue exploring">
        <Cards columns={2} items={[
          { href: "/products", name: "Products", text: "Discover storage systems", photo: "/images/products/p4.webp" },
          { href: "/projects", name: "Projects", text: "See selected installations", photo: "/images/home/project-1.webp" },
        ]} />
      </Section>
    </>
  );
}
