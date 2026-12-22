import Image from "next/image";
import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";
import type { Metadata } from "next";
import { Faq } from "../components/home/Faq";
import { Motion } from "../components/home/Motion";
import { JsonLd } from "../components/seo/JsonLd";
import { faqs } from "../content/faq";
import { Arrow, ProductShowcase } from "../components/home/ProductShowcase";
import { IndustryShowcase } from "../components/home/IndustryShowcase";
import { ProjectReel } from "../components/home/ProjectReel";
import { allProducts, groups } from "../content/products";
import { posts } from "../content/blog";
import { clients, company, contact, projects, siteUrl } from "../content/site";
import h from "./home.module.css";
import sx from "../components/home/sections.module.css";

export const metadata: Metadata = {
  title: { absolute: "Racking & Shelving Systems in Kuwait | Al-Yousifi" },
  description:
    "Al-Yousifi designs, supplies and installs pallet racking, shelving, cantilever racking and mezzanine floors for warehouses, stores and archives across Kuwait. Request a quote.",
  alternates: { canonical: "/" },
  openGraph: { title: "Racking & Shelving Systems in Kuwait | Al-Yousifi", description: "Design, supply and installation of racking and shelving for businesses in Kuwait.", url: "/", type: "website", images: ["/images/photos/forklift-aisle.webp"] },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    url: siteUrl,
    logo: `${siteUrl}/images/brand/logo.webp`,
    image: `${siteUrl}/images/photos/forklift-aisle.webp`,
    telephone: contact.phone,
    email: contact.email,
    foundingDate: String(company.founded),
    parentOrganization: { "@type": "Organization", name: "Easa Husain Al-Yousifi & Sons" },
    address: { "@type": "PostalAddress", streetAddress: "Shuwaikh, Block C, Street 30, Sweet Land Chocolate Factory, 1st Floor", addressLocality: "Shuwaikh", addressCountry: "KW" },
    areaServed: { "@type": "Country", name: "Kuwait" },
    description: "Design, supply and installation of racking and shelving systems in Kuwait.",
  },
  { "@context": "https://schema.org", "@type": "WebSite", name: "Al-Yousifi", url: siteUrl },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

// The services, told once, in the order a job runs. One line icon for each.
const steps = [
  { name: "Consultation", text: "We look at what you store and the budget you have.", icon: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5" },
  { name: "Design", text: "We measure your space and draw the system on computer.", icon: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" },
  { name: "Supply", text: "A range of products is available from stock in Kuwait.", icon: "M2 6h11v10H2zM13 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4" },
  { name: "Installation", text: "Our crew puts the system up.", icon: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" },
  { name: "After installation", text: "We move, correct and extend existing systems.", icon: "M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.500-6.500a4 4 0 0 0 5-5L15 12l-3-3z" },
];

// Counted from the site's own content, so they stay true when it changes.
const trust = [
  { value: String(company.founded), label: "Established in Kuwait", icon: "M12 3v4M5 7h14M7 7v13M17 7v13M4 20h16" },
  { value: String(allProducts.length), label: "Storage products", icon: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" },
  { value: String(steps.length), label: "Project stages", icon: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" },
  { value: String(groups.length), label: "Product families", icon: "M12 21s7-6.500 7-11a7 7 0 0 0-14 0c0 4.500 7 11 7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z" },
];

// The three figures in the photograph band. Counted from the content, so they stay true when it changes.
function Heading({ title, text }: { title: string; text?: string }) {
  return (
    <header className={h.heading} data-anim="up">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </header>
  );
}

// Each item in a row starts a moment after the one before.
const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

// Stand-ins: there are no photographs of these jobs yet. One for each of the first six projects, in order.
const projectPhotos = [1, 2, 3, 4, 5, 6].map((n) => `/images/home/project-${n}.webp`);

export default function Home() {
  return (
    <>
      <Motion />
      <JsonLd data={schema} />
      <section className={`${h.hero} ${h.heroFull}`}>
        <div className={h.heroText}>
          <h1>
            <span className={h.line}><span>Warehouse racking &amp; shelving</span></span>{" "}
            <span className={h.line}><span>solutions in Kuwait</span></span>
          </h1>
          <p className={h.lead}>Design, supply and installation of racking, shelving and customised storage systems for businesses across Kuwait.</p>
          <div className={h.actions}>
            <Button label="Request a quote" variant="primary" size="lg" href="/request-a-quote" />
            <Button label="Explore products" size="lg" href="/products" />
          </div>
        </div>
        <div className={h.heroMedia}>
          <div className={h.slides}>
            <Image src="/images/photos/forklift-aisle.webp" alt="Yellow forklifts working between tall racks of pallets" fill priority sizes="100vw" />
            <Image src="/images/photos/stocked-aisle.webp" alt="" fill sizes="100vw" />
            <Image src="/images/photos/site-walk.webp" alt="" fill sizes="100vw" />
          </div>
        </div>
        <ul className={h.trust}>
          {trust.map((t) => (
            <li key={t.label}>
              <span className={h.trustIcon}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.icon} /></svg></span>
              <span>
                {t.value && <strong data-count={t.value}>{t.value}</strong>}
                {t.label}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${h.section} ${h.split}`}>
        <div className={h.frame} data-anim="left">
          <Image src="/images/photos/kuwait.webp" alt="Kuwait Towers in the evening" fill sizes="(max-width: 900px) 100vw, 560px" />
        </div>
        <div data-anim="right">
          <h2 className={h.title}>Your racking and storage partner in Kuwait</h2>
          <p>
            Adel Easa <span className={h.whole}>Al-Yousifi</span> established the company to&nbsp;meet a&nbsp;need for{" "}
            <span className={h.whole}>a high-quality</span> supplier. As part of the Easa Husain <span className={h.whole}>Al-Yousifi</span> &amp; Sons group, we work on storage
            of every size, from a single archive room to a full&nbsp;warehouse.
          </p>
          <Button label="About Us" variant="primary" size="lg" href="/about" />
        </div>
      </section>

      <section className={`${h.section} ${h.soft}`}>
        <header className={h.headingRow} data-anim="up">
          <div>
            <h2 className={h.title}>Our products</h2>
            <p>Four product families, each with its own range. Choose one to see what we supply.</p>
          </div>
          <Link className={`${h.viewAll} ${h.viewAllTop}`} href="/products">
            View all products
            <Arrow />
          </Link>
        </header>
        <ProductShowcase />
        {/* Phones have the same button under the products instead. */}
        <Link className={`${h.viewAll} ${h.viewAllBelow}`} href="/products">
          View all products
          <Arrow />
        </Link>
      </section>

      <section className={h.section} id="industries">
        <Heading title="Industries we serve" text="Storage for the sectors we have already worked with in Kuwait." />
        <IndustryShowcase />
      </section>

      <section className={`${h.section} ${h.soft} ${h.services}`}>
        <header className={h.headingRow} data-anim="up">
          <h2 className={h.title}>Our services</h2>
          <Link className={`${h.viewAll} ${h.viewAllTop}`} href="/services">
            More about our services
            <Arrow />
          </Link>
        </header>
        <ol className={h.steps}>
          {steps.map((step, i) => (
            <li key={step.name} data-anim="up" style={delay(i)}>
              <span className={h.stepIcon}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={step.icon} /></svg>
              </span>
              <h3>{i + 1}. {step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <Link className={`${h.viewAll} ${h.viewAllBelow}`} href="/services">
          More about our services
          <Arrow />
        </Link>
      </section>

      <section className={`${h.section} ${sx.bleed}`}>
        <header className={h.headingRow} data-anim="up">
          <div>
            <h2 className={h.title}>Featured projects</h2>
            <p>Warehouse, retail and archive storage for businesses in Kuwait.</p>
          </div>
          <Link className={`${h.viewAll} ${h.viewAllTop}`} href="/projects">
            All projects
            <Arrow />
          </Link>
        </header>
        <ProjectReel items={projects.slice(0, projectPhotos.length).map((p, i) => ({ work: p.work, client: p.client, photo: projectPhotos[i], slug: p.slug }))} />
        <Link className={`${h.viewAll} ${h.viewAllBelow}`} href="/projects">
          All projects
          <Arrow />
        </Link>
      </section>

      <section className={`${h.section} ${h.soft}`}>
        <header className={h.headingRow} data-anim="up">
          <h2 className={h.title}>Insights</h2>
          <Link className={`${h.viewAll} ${h.viewAllTop}`} href="/blog">
            All articles
            <Arrow />
          </Link>
        </header>
        <ul className={h.news} data-anim="up">
          {posts.slice(0, 3).map((item, i) => (
            <li key={item.slug}>
              <Link href={`/blog/${item.slug}`}>
                <span className={h.newsPhoto}>
                  <Image src={item.cover} alt="" fill sizes={i === 0 ? "(max-width: 900px) 100vw, 640px" : "200px"} />
                </span>
                <span className={h.newsText}>
                  <span className={h.date}>{item.category}</span>
                  <h3>{item.title}</h3>
                  <span className={h.summary}>{item.summary}</span>
                </span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
        <Link className={`${h.viewAll} ${h.viewAllBelow}`} href="/blog">
          All articles
          <Arrow />
        </Link>
      </section>

      <section className={h.section} id="faq">
        <Heading title="Frequently asked questions" text="Short answers about types of racking and shelving, and getting a quote." />
        <div data-anim="up"><Faq /></div>
      </section>

      <section className={`${h.section} ${h.grey} ${sx.clients}`}>
        <Image className={h.backdrop} src="/images/photos/warehouse-aisle.webp" alt="" fill sizes="100vw" />
        <Heading title="Our clients" />
        {/* Two rows that drift opposite ways. Each row is written twice so the loop has no seam. */}
        <div className={h.logos} data-anim="up">
          {[clients.slice(0, 16), clients.slice(16)].map((row, r) => (
            <div key={r} className={h.logoRow}>
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1}>
                  {row.map(([file, name]) => (
                    <li key={file}>
                      <Image src={`/images/clients/${file}.webp`} alt={name} width={160} height={96} />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      </section>

    </>
  );
}
