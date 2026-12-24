import Image from "next/image";
import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";
import { Cta, Section, Split, Stats, Why } from "../../components/inner/Blocks";
import c from "../../components/inner/inner.module.css";
import { PageHead } from "../../components/sections/PageHead";
import { industries } from "../../content/industries";
import { allProducts } from "../../content/products";
import { clients, projects } from "../../content/site";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Racking and Shelving Company in Kuwait", description: "Al-Yousifi General Trading & Contracting Co., established in Kuwait in 1984, part of the Easa Husain Al-Yousifi & Sons group. Racking and shelving design, supply and installation.", path: "/about" });

// Drawn from the history on the old website. Each point is a fact stated there.
const timeline = [
  ["1984", "Founded", "Adel Easa Al-Yousifi establishes the company in Kuwait as a supplier of general products."],
  ["Growth", "Government tenders", "The company moves into government tendering and wins many competitive tenders."],
  ["Large projects", "Warehouses and archives", "Storage work for retailers, hospitals and a 25,000 m² warehouse for KGL at Mina Abdulla."],
  ["Today", "Storage specialists", "Design, supply, installation and after‑sales care for racking and shelving."],
] as const;

export default function Page() {
  return (
    <>
      <PageHead title="Racking and shelving company in Kuwait" trail={[["About Us", "/about"]]} intro="A Kuwaiti company, in business since 1984, that designs, supplies and installs storage systems." />

      <Split title="Our story" photo="/images/photos/kuwait.webp" alt="Kuwait Towers in the evening" photo2="/images/photos/shelving-hall.webp">
        <div className={c.justify}>
        <p>Al-Yousifi General Trading &amp; Contracting Co. was established in 1984 by Adel Easa Al-Yousifi to meet a need in the market for a high-quality supplier. Our storage division, part of the Easa Husain Al-Yousifi &amp; Sons group, now helps customers choose the most suitable and economical system for their space.</p>
        </div>
        <ul className={c.facts3}>
          <li>Since 1984</li>
          <li>Shuwaikh, Kuwait</li>
          <li>Design to installation</li>
        </ul>
        <Button label="Talk to our team" variant="primary" size="lg" href="/contact" />
      </Split>

      <Section title="Al-Yousifi in numbers" tone="dark" photo="/images/photos/warehouse-aisle.webp">
        <Stats items={[["1984", "Established in Kuwait"], [String(allProducts.length), "Storage products"], [String(industries.length), "Industries served"], ["9", "Manufacturer certificates"]]} />
      </Section>

      <Section title="Mission and vision">
        <dl className={c.panels}>
          <div data-anim="up" style={{ "--i": 0 } as React.CSSProperties}>
            <Image src="/images/photos/forklift-aisle.webp" alt="" fill sizes="(max-width: 900px) 100vw, 600px" />
            <dt>Our mission</dt>
            <dd>To supply, design and install storage systems that suit each customer&apos;s space and budget.</dd>
            <dd>Always with the highest standards of ethics and professionalism.</dd>
          </div>
          <div data-anim="up" style={{ "--i": 2 } as React.CSSProperties}>
            <Image src="/images/home/news-3.webp" alt="" fill sizes="(max-width: 900px) 100vw, 600px" />
            <dt>Our vision</dt>
            <dd>To create lasting value for everyone involved: our customers, our partners and the community we work in.</dd>
            <dd>We believe every business should be charitable and supportive to all its stakeholders.</dd>
          </div>
        </dl>
      </Section>

      <Section title="Our journey" tone="soft">
        <ol className={c.timeline}>
          {timeline.map(([when, name, text], i) => (
            <li key={when} data-anim="up" style={{ "--i": i } as React.CSSProperties}>
              <strong>{when}</strong>
              <h3>{name}</h3>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Why choose Al-Yousifi" link={["Our services", "/services"]}>
        <Why items={[
          ["time", "Over 40 years in Kuwait", "In business since 1984, with storage work for government bodies, retailers and hospitals.", "/images/home/news-1.webp", "Experience"],
          ["plan", "Planned to fit your space", "We measure your site and plan the layout by computer, so the system fits your space.", "/images/photos/drawing-table.webp", "Engineering"],
          ["stock", "Ready from stock", "A full range of racking and shelving, much of it available from stock, at competitive prices.", "/images/photos/stocked-aisle.webp", "Availability"],
          ["shield", "Certified manufacturer", "Our systems come from Rosss S.p.A. of Italy, which holds ISO and other certificates.", "/images/photos/shelf-detail.webp", "Quality"],
        ]} />
      </Section>

      <Section title="Our work in Kuwait" tone="soft" link={["All projects", "/projects"]}>
        <ul className={c.mosaic}>
          {projects.filter((p) => p.photo).slice(0, 5).map((p, i) => (
            <li key={p.slug} data-anim="up" style={{ "--i": i } as React.CSSProperties}>
              <Link href={`/projects/${p.slug}`}>
                <Image src={p.photo!} alt="" fill sizes="(max-width: 900px) 50vw, 600px" />
                <span><strong>{p.work}</strong><small>{p.client}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Certified manufacturing" text="Our systems are made by Rosss S.p.A. of Italy, which holds these certificates." link={["See all certificates", "/certificates"]}>
        <ul className={c.certRow}>
          {[1, 2, 3, 4, 5].map((n) => (
            <li key={n}>
              <Link href="/certificates">
                <Image src={`/images/certificates/cer${n}.webp`} alt={`Certificate ${n} issued to Rosss S.p.A.`} width={700} height={928} sizes="(max-width: 600px) 50vw, 220px" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Trusted by organisations" tone="soft" link={["All clients", "/clients"]}>
        <ul className={c.logos}>
          {clients.slice(0, 12).map(([file, name]) => (
            <li key={file}><Image src={`/images/clients/${file}.webp`} alt={name} width={160} height={96} /></li>
          ))}
        </ul>
      </Section>

      <Cta title="Discuss your next storage project" />
    </>
  );
}
