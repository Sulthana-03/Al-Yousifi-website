import { Button } from "@astryxdesign/core/Button";
import { Cards, Section } from "../components/inner/Blocks";
import { PageHead } from "../components/sections/PageHead";

export default function NotFound() {
  return (
    <>
      <PageHead title="404: page not found" intro="The page may have moved or is no longer available.">
        <Button label="Back to home" variant="primary" size="lg" href="/" />
      </PageHead>
      <Section title="Helpful destinations">
        <Cards items={[
          { href: "/products", name: "Products", text: "Browse systems", photo: "/images/products/p4.webp" },
          { href: "/services", name: "Services", text: "Explore services", photo: "/images/photos/drawing-table.webp" },
          { href: "/contact", name: "Contact", text: "Ask our team", photo: "/images/photos/kuwait.webp" },
        ]} />
      </Section>
    </>
  );
}
