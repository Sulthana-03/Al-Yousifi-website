import { Suspense } from "react";
import h from "../../app/home.module.css";
import { Section } from "../../components/inner/Blocks";
import c from "../../components/inner/inner.module.css";
import { EnquiryForm } from "../../components/forms/EnquiryForm";
import { PageHead } from "../../components/sections/PageHead";
import { contact, whatsapp } from "../../content/site";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Contact Al-Yousifi Racking in Kuwait", description: "Call, WhatsApp, email or visit Al-Yousifi in Shuwaikh, Kuwait, for racking and shelving enquiries.", path: "/contact" });

const ways: [string, string, string, string][] = [
  ["Call", contact.phone, contact.phoneHref, `Fax ${contact.fax}`],
  ["Email", contact.email, `mailto:${contact.email}`, "Send drawings or a list of what you store"],
  ["Location", "Shuwaikh, Block C, Street 30", "https://www.google.com/maps/search/?api=1&query=Sweet+land+chocolate+factory+Kuwait", "Sweet Land Chocolate Factory, 1st Floor"],
];

export default function Page() {
  return (
    <>
      <PageHead title="Contact Al-Yousifi Racking in Kuwait" trail={[["Contact", "/contact"]]} intro="Call, message or write to us. Tell us what you store and we will take it from there." />
      <Section title="Get in touch" tone="soft">
        <ul className={c.features}>
          {ways.map(([name, value, href, note]) => (
            <li key={name}>
              <h3>{name}</h3>
              <div className={c.side}><a className={c.line} href={href}>{value}<small>{note}</small></a></div>
            </li>
          ))}
        </ul>
      </Section>
      <section className={h.section}>
        <div className={c.formLayout}>
          <div>
            <h2 className={h.title}>Send an enquiry</h2>
            <Suspense>
              <EnquiryForm kind="contact" />
            </Suspense>
          </div>
          <aside className={c.panel}>
            <h3>Prefer to chat?</h3>
            <p>Message us on WhatsApp with a photo of your space.</p>
            <div className={c.side}>
              <a className={c.line} href={`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.message)}`} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
            </div>
          </aside>
        </div>
      </section>
      <Section title="Find us in Shuwaikh" tone="soft">
        <iframe className={c.map} title="Map of our office in Shuwaikh, Kuwait" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3478.7258863702837!2d47.92955861550529!3d29.319715359396344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fcf9b02e8a55d2f%3A0xb27157b064d38002!2sSweet%20land%20chocolate%20factory!5e0!3m2!1sen!2sin!4v1630570067323!5m2!1sen!2sin" loading="lazy" />
      </Section>
    </>
  );
}
