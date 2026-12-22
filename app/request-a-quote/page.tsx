import { Suspense } from "react";
import h from "../../app/home.module.css";
import { Section, Steps } from "../../components/inner/Blocks";
import c from "../../components/inner/inner.module.css";
import { EnquiryForm } from "../../components/forms/EnquiryForm";
import { PageHead } from "../../components/sections/PageHead";
import { contact, whatsapp } from "../../content/site";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Request a Racking Quotation in Kuwait", description: "Tell us what you store and how much room you have, and Al-Yousifi will come back with a proposal for racking or shelving in Kuwait.", path: "/request-a-quote" });

export default function Page() {
  return (
    <>
      <PageHead title="Request a racking quotation in Kuwait" trail={[["Request a quote", "/request-a-quote"]]} intro="A few details about your goods and your space are enough to start." />
      <section className={`${h.section} ${h.soft}`}>
        <div className={c.formLayout}>
          <div className={c.panel}>
            <h2 className={h.title}>Contact and project information</h2>
            <Suspense>
              <EnquiryForm kind="quote" />
            </Suspense>
          </div>
          <aside className={c.panel}>
            <h3>Speak to us now</h3>
            <div className={c.side}>
              <a className={c.line} href={contact.phoneHref}>{contact.phone}<small>Phone</small></a>
              <a className={c.line} href={`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.message)}`} target="_blank" rel="noopener noreferrer">WhatsApp<small>Send photos of your space</small></a>
              <a className={c.line} href={`mailto:${contact.email}`}>{contact.email}<small>Email</small></a>
              <span className={c.line}>Since 1984<small>Part of the Easa Husain Al-Yousifi &amp; Sons group</small></span>
            </div>
          </aside>
        </div>
      </section>
      <Section title="What happens next?" tone="dark">
        <Steps items={[
          ["We review your requirement", "We read what you store and the space you described."],
          ["We discuss the project", "We contact you, and measure the site where needed."],
          ["We prepare your quotation", "You receive a proposal for the system and the work."],
        ]} />
      </Section>
    </>
  );
}
