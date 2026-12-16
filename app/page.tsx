import Image from "next/image";
import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";
import { ClientStrip } from "../components/home/ClientStrip";
import { NeedPicker } from "../components/home/NeedPicker";
import { HairlineFigure } from "../components/figures/HairlineFigure";
import { allProducts } from "../content/products";
import { contact, news, process, projects } from "../content/site";
import h from "./home.module.css";

// Each service has a photo and a line icon.
const services = [
  { name: "Site measurement", text: "Our crew measures your space, so columns and obstructions are solved early.", photo: "site-walk", icon: "M3 8h18v8H3zM7 8v4M11 8v3M15 8v4M19 8v3" },
  { name: "Computer-aided design", text: "Engineers lay out a system that fits your budget and can grow later.", photo: "drawing-table", icon: "M3 4h18v12H3zM8 20h8M12 16v4M7 12l3-4 3 3 4-4" },
  { name: "Supply and installation", text: "We deliver the system and our crew puts it up.", photo: "forklift-aisle", icon: "M2 6h11v10H2zM13 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4" },
  { name: "After installation", text: "We move, correct and extend existing systems.", photo: "warehouse-floor", icon: "M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.500-6.500a4 4 0 0 0 5-5L15 12l-3-3z" },
];

export default function Home() {
  return (
    <>
      <section className={h.hero}>
        <div className={h.heroText}>
          <h1>Storage, planned to the metre</h1>
          <p>Racking and shelving, designed, supplied and installed in Kuwait.</p>
          <div className={h.actions}>
            <Button label="Request a quote" variant="primary" size="lg" href="/request-a-quote" />
            <Button label="Explore products" size="lg" href="/products" />
          </div>
        </div>
        <div className={h.heroArt}>
          <div className={h.heroPhoto}>
            <Image src="/photos/warehouse-aisle.jpg" alt="A high warehouse aisle with a forklift between tall racks" fill priority sizes="(max-width: 900px) 100vw, 60vw" />
          </div>
          <div className={h.heroFigure}>
            <HairlineFigure name="racking" />
          </div>
        </div>
      </section>

      <section className={`${h.section} ${h.intro}`}>
        <div className={h.reveal}>
          <h2>A Kuwaiti partner for offices and warehouses</h2>
          <p className={h.lead}>
            Al-Yousifi General Trading &amp; Contracting plans, supplies and installs storage, as part of the
            Easa Husain Al-Yousifi &amp; Sons group. From a single archive room to a full warehouse, we look at
            what you store and draw a system for your building.
          </p>
          <Button label="About the company" variant="primary" size="lg" href="/about" />
        </div>
        <dl className={`${h.years} ${h.reveal}`}>
          <div><dt>1984</dt><dd>Company established in Kuwait</dd></div>
          <div><dt>1952</dt><dd>The Al-Yousifi group began</dd></div>
        </dl>
      </section>

      <section className={`${h.section} ${h.dark}`}>
        <h2>Our products</h2>
        <ul className={h.products}>
          {allProducts.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.group.slug}/${p.slug}`}>
                <span className={h.productPhoto}>
                  <Image src={p.photos[0]} alt="" fill sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 20vw" />
                </span>
                <span className={h.productName}>{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${h.section} ${h.tint}`}>
        <h2>What do you need to store?</h2>
        <NeedPicker />
      </section>

      <section className={`${h.section} ${h.offer}`}>
        <h2>One company from drawing to finished racks</h2>
        <ul className={h.services}>
          {services.map((s) => (
            <li key={s.name} className={h.reveal}>
              <span className={h.servicePhoto}>
                <Image src={`/photos/${s.photo}.jpg`} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw" />
              </span>
              <span className={h.serviceIcon}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.icon} /></svg>
              </span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
        <Button label="Our services" variant="primary" size="lg" href="/services" />
      </section>

      <section className={`${h.section} ${h.gold}`}>
        <h2>How a project runs</h2>
        <ol className={h.timeline}>
          {process.map((step) => (
            <li key={step.name} className={h.reveal}>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${h.section} ${h.dark}`}>
        <div className={h.head}>
          <h2>Selected projects</h2>
          <Button label="All projects" variant="primary" size="lg" href="/projects" />
        </div>
        <div className={h.work}>
          <ul className={h.projects}>
            {projects.slice(0, 6).map((p) => (
              <li key={p.client + p.work}>
                <h3>{p.work}</h3>
                <p>{p.client}</p>
              </li>
            ))}
          </ul>
          <div className={`${h.shot} ${h.fill} ${h.reveal}`}>
            <Image src="/photos/shelving-hall.jpg" alt="Long rows of shelving" fill sizes="(max-width: 900px) 100vw, 560px" />
          </div>
        </div>
      </section>

      <section className={h.section}>
        <h2>Organisations we have served</h2>
        <ClientStrip />
      </section>

      <section className={`${h.section} ${h.split} ${h.tint}`}>
        <div className={h.reveal}>
          <h2>Built in Kuwait since 1984</h2>
          <p className={h.lead}>
            Adel Easa Al-Yousifi established the company to meet a need for a high-quality supplier. The wider
            group traces back to 1952.
          </p>
          <p>
            We aim to keep the highest standards of ethics and professionalism, and to create value for everyone
            involved.
          </p>
        </div>
        <div className={`${h.shot} ${h.mono} ${h.reveal}`}>
          <Image src="/photos/kuwait.jpg" alt="Kuwait Towers in the evening" fill sizes="(max-width: 900px) 100vw, 560px" />
        </div>
      </section>

      <section className={h.section}>
        <h2>News</h2>
        <ul className={h.news}>
          {news.map((item, i) => (
            <li key={item.slug} className={h.reveal}>
              <div className={`${h.shot} ${h.mono}`}>
                <Image src={["/photos/forklift-aisle.jpg", "/photos/warehouse-floor.jpg", "/photos/site-walk.jpg"][i]} alt="" fill sizes="(max-width: 900px) 100vw, 380px" />
              </div>
              <p className={h.date}>{item.date}</p>
              <h3><Link href={`/news/${item.slug}`}>{item.title}</Link></h3>
              <p>{item.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${h.section} ${h.closing}`}>
        <Image src="/photos/racking-run.jpg" alt="" fill sizes="100vw" />
        <div className={h.split}>
          <div>
            <h2>Tell us about your space</h2>
            <p className={h.lead}>Send us the size and what you store, and we will come back with a proposal.</p>
            <Button label="Request a quote" variant="primary" size="lg" href="/request-a-quote" />
          </div>
          <ul className={h.contacts}>
            <li><span>Call</span><a href={contact.phoneHref}>{contact.phone}</a></li>
            <li><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><span>Visit</span><Link href="/contact">{contact.address}</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}
