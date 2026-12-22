import h from "../../app/home.module.css";
import { Cta } from "../../components/inner/Blocks";
import c from "../../components/inner/inner.module.css";
import { PageHead } from "../../components/sections/PageHead";
import { contact } from "../../content/site";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Privacy Policy", description: "How Al-Yousifi handles the details you send through this website.", path: "/privacy" });

export default function Page() {
  return (
    <>
      <PageHead title="Privacy policy" trail={[["Privacy policy", "/privacy"]]} intro="How we handle what you send through this website." />
      <section className={h.section}>
        <div className={c.prose}>
          <h2>Information collected</h2>
          <p>The forms ask for your name, company, phone number, email address and what you write about your project.</p>
          <h2>How enquiry data is used</h2>
          <p>To reply to your enquiry and to prepare a quotation.</p>
          <h2>Cookies and analytics</h2>
          <p>This website does not currently use analytics or advertising tools. The map on the Contact page is provided by Google, which may set its own cookies.</p>
          <h2>Data retention and sharing</h2>
          <p>Ask us how long your details are kept and who can see them, or ask us to delete them.</p>
          <h2>Contact and privacy requests</h2>
          <p>Email <a href={`mailto:${contact.email}`}>{contact.email}</a> or call {contact.phone}.</p>
        </div>
      </section>
      <Cta title="Questions about your details?" text="Contact us, or ask us for a quotation." />
    </>
  );
}
