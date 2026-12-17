import Image from "next/image";
import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";
import { Motion } from "../components/home/Motion";
import { Arrow, ProductShowcase } from "../components/home/ProductShowcase";
import { allProducts } from "../content/products";
import { clients, contact, news, process, projects } from "../content/site";
import h from "./home.module.css";

// Each service has a photo and a line icon.
const services = [
  { name: "Site measurement", text: "Our crew measures your space, so columns and obstructions are solved early.", photo: "site-walk", icon: "M3 8h18v8H3zM7 8v4M11 8v3M15 8v4M19 8v3" },
  { name: "Computer-aided design", text: "Engineers lay out a system that fits your budget and can grow later.", photo: "drawing-table", icon: "M3 4h18v12H3zM8 20h8M12 16v4M7 12l3-4 3 3 4-4" },
  { name: "Supply and installation", text: "We deliver the system and our crew puts it up.", photo: "forklift-aisle", icon: "M2 6h11v10H2zM13 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4" },
  { name: "After installation", text: "We move, correct and extend existing systems.", photo: "warehouse-floor", icon: "M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.500-6.500a4 4 0 0 0 5-5L15 12l-3-3z" },
];

// One line icon for each of the four project steps, in order.
const stepIcons = [
  "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",
  "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
  "M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.500-6.500a4 4 0 0 0 5-5L15 12l-3-3z",
];

// Counted from the site's own content, so they stay true when it changes.
const facts = [
  ["1952", "The Al-Yousifi group began"],
  ["1984", "Established in Kuwait"],
  [String(allProducts.length), "Storage products"],
  [String(services.length), "Services, from survey to after-care"],
];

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
      <section className={h.hero}>
        <div className={h.slides}>
          <Image src="/images/photos/forklift-aisle.webp" alt="Yellow forklifts working between tall racks of pallets" fill priority sizes="100vw" />
          <Image src="/images/photos/stocked-aisle.webp" alt="" fill sizes="100vw" />
          <Image src="/images/photos/site-walk.webp" alt="" fill sizes="100vw" />
        </div>
        <div className={h.heroText}>
          <h1>
            <span className={h.line}><span>Storage, planned</span></span>{" "}
            <span className={h.line}><span>to the metre</span></span>
          </h1>
          <p>Racking and shelving, designed, supplied and installed in Kuwait.</p>
          <div className={h.actions}>
            <Button label="Request a quote" variant="primary" size="lg" href="/request-a-quote" />
            <Button label="Explore products" size="lg" href="/products" />
          </div>
        </div>
      </section>

      <dl className={h.facts}>
        {facts.map(([value, label]) => (
          <div key={label}>
            <dt data-count={value}>{value}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>

      <section className={`${h.section} ${h.split}`}>
        <div className={h.frame} data-anim="left">
          <Image src="/images/photos/kuwait.webp" alt="Kuwait Towers in the evening" fill sizes="(max-width: 900px) 100vw, 560px" />
        </div>
        <div data-anim="right">
          <h2>A Kuwaiti partner for offices and warehouses</h2>
          <p>
            Adel Easa Al-Yousifi established the company to meet a need for a high-quality supplier. As part of the
            Easa Husain Al-Yousifi &amp; Sons group, we plan, supply and install storage, from a single archive room
            to a full warehouse.
          </p>
          <Button label="About the company" variant="primary" size="lg" href="/about" />
        </div>
      </section>

      <section className={`${h.section} ${h.soft}`}>
        <header className={h.headingRow} data-anim="up">
          <div>
            <h2 className={h.title}>Our products</h2>
            <p>Choose a family to see what suits your goods.</p>
          </div>
          <Link className={h.viewAll} href="/products">
            View all {allProducts.length} products
            <Arrow />
          </Link>
        </header>
        <ProductShowcase />
      </section>

      <section className={`${h.section} ${h.split} ${h.flip}`}>
        <div className={h.frame} data-anim="right">
          <Image src="/images/photos/drawing-table.webp" alt="Two people checking a layout drawing" fill sizes="(max-width: 900px) 100vw, 560px" />
        </div>
        <div data-anim="left">
          <h2 className={h.title}>Our services</h2>
          <p>From drawing to finished racks, one company looks after every stage.</p>
          <ul className={h.services}>
            {services.map((s, i) => (
              <li key={s.name} data-anim="up" style={delay(i % 2)}>
                <span className={h.serviceIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.icon} /></svg>
                </span>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
          <Button label="More about our services" variant="primary" size="lg" href="/services" />
        </div>
      </section>

      <section className={`${h.section} ${h.grey}`}>
        <Image className={h.backdrop} src="/images/home/process.webp" alt="" fill sizes="100vw" />
        <Heading title="How a project runs" text="Four steps, from the first talk to finished racks." />
        <ol className={h.steps}>
          {process.map((step, i) => (
            <li key={step.name} data-anim="up" style={delay(i)}>
              <span className={h.stepIcon}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={stepIcons[i]} /></svg>
              </span>
              <span className={h.stepNumber} aria-hidden="true">{i + 1}</span>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${h.section} ${h.warm}`}>
        <header className={h.headingRow} data-anim="up">
          <div>
            <h2 className={h.title}>Featured projects</h2>
            <p>Some of the places we have fitted out. Photos are illustrative.</p>
          </div>
          <Link className={h.viewAll} href="/projects">
            All projects
            <Arrow />
          </Link>
        </header>
        <ul className={h.work}>
          {projects.slice(0, projectPhotos.length).map((p, i) => (
            <li key={p.client + p.work} data-anim="up" style={delay(i % 3)}>
              <Link href="/projects">
                <span className={h.workPhoto}>
                  <Image src={projectPhotos[i]} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 390px" />
                  <span className={h.workLabel} aria-hidden="true">View project</span>
                </span>
                <h3>{p.work}</h3>
                <p>{p.client}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${h.section} ${h.soft}`}>
        <Heading title="Organisations we have served" />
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

      <section className={h.section}>
        <header className={h.headingRow} data-anim="up">
          <h2 className={h.title}>News</h2>
          <Link className={h.viewAll} href="/news">
            All news
            <Arrow />
          </Link>
        </header>
        <ul className={h.news} data-anim="up">
          {news.map((item, i) => (
            <li key={item.slug}>
              <Link href={`/news/${item.slug}`}>
                <span className={h.newsPhoto}>
                  <Image src={`/images/home/news-${i + 1}.webp`} alt="" fill sizes={i === 0 ? "(max-width: 900px) 100vw, 640px" : "200px"} />
                </span>
                <span className={h.newsText}>
                  <span className={h.date}>{item.label}</span>
                  <h3>{item.title}</h3>
                  <span className={h.summary}>{item.summary}</span>
                </span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${h.section} ${h.split} ${h.closing}`}>
        <div>
          <h2 className={h.title}>Tell us about your space</h2>
          <p>Send us the size and what you store, and we will come back with a proposal.</p>
          <Button label="Request a quote" variant="primary" size="lg" href="/request-a-quote" />
        </div>
        <ul className={h.contacts} data-anim="right">
          <li><span>Call</span><a href={contact.phoneHref}>{contact.phone}</a></li>
          <li><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          <li><span>Visit</span><Link href="/contact">{contact.address}</Link></li>
        </ul>
      </section>
    </>
  );
}
