import Image from "next/image";
import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";
import { Motion } from "../components/home/Motion";
import { Arrow, ProductShowcase } from "../components/home/ProductShowcase";
import { allProducts } from "../content/products";
import { clients, contact, news, projects } from "../content/site";
import h from "./home.module.css";

// The services, told once, in the order a job runs. One line icon for each.
const steps = [
  { name: "Consultation", text: "We look at what you store and the budget you have.", icon: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5" },
  { name: "Design", text: "We measure your space and draw the system on computer.", icon: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" },
  { name: "Supply", text: "A range of products is available from stock in Kuwait.", icon: "M2 6h11v10H2zM13 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4" },
  { name: "Installation", text: "Our crew puts the system up.", icon: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" },
  { name: "After installation", text: "We move, correct and extend existing systems.", icon: "M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.500-6.500a4 4 0 0 0 5-5L15 12l-3-3z" },
];

// Counted from the site's own content, so they stay true when it changes.
const facts = [
  ["1952", "The Al-Yousifi group began"],
  ["1984", "Established in Kuwait"],
  [String(allProducts.length), "Storage products"],
  [String(steps.length), "Steps, from first talk to after-care"],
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
            <p>Choose a category to find the right storage for your goods.</p>
          </div>
          <Link className={`${h.viewAll} ${h.viewAllTop}`} href="/products">
            View all {allProducts.length} products
            <Arrow />
          </Link>
        </header>
        <ProductShowcase />
        {/* Phones have the same button under the products instead. */}
        <Link className={`${h.viewAll} ${h.viewAllBelow}`} href="/products">
          View all {allProducts.length} products
          <Arrow />
        </Link>
      </section>

      <section className={`${h.section} ${h.grey}`}>
        <Image className={h.backdrop} src="/images/home/process.webp" alt="" fill sizes="100vw" />
        <Heading title="Our services" text="From the first talk to finished racks and after, one company looks after every stage." />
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
        <div className={h.stepsMore}>
          <Button label="More about our services" variant="primary" size="lg" href="/services" />
        </div>
      </section>

      <section className={`${h.section} ${h.warm}`}>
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
        <Link className={`${h.viewAll} ${h.viewAllBelow}`} href="/projects">
          All projects
          <Arrow />
        </Link>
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
          <Link className={`${h.viewAll} ${h.viewAllTop}`} href="/news">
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
        <Link className={`${h.viewAll} ${h.viewAllBelow}`} href="/news">
          All news
          <Arrow />
        </Link>
      </section>

      <section className={`${h.section} ${h.split} ${h.closing}`}>
        <div>
          <h2 className={h.title}>Tell us about your space</h2>
          <p>Send us the size and what you store, and we will come back with a proposal.</p>
          <Button label="Request a quote" variant="primary" size="lg" href="/request-a-quote" />
        </div>
        <ul className={h.contacts} data-anim="right">
          <li><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" /></svg>Call</span><a href={contact.phoneHref}>{contact.phone}</a></li>
          <li><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 7 9-7" /></svg>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          <li><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.500 7-11a7 7 0 0 0-14 0c0 4.500 7 11 7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z" /></svg>Visit</span><Link href="/contact">{contact.address}</Link></li>
        </ul>
      </section>
    </>
  );
}
