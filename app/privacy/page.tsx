import { PageHead } from "../../components/sections/PageHead";
import styles from "../../components/sections/site.module.css";
import { contact } from "../../content/site";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Privacy policy", description: "How Al-Yousifi handles the details you send through this website.", path: "/privacy" });

export default function Page() {
  return (
    <>
      <PageHead title="Privacy policy" intro="Draft, to be approved by the company." />
      <section className={`${styles.section} ${styles.prose}`}>
        <h2>What the forms ask for</h2>
        <p>Your name, company, phone number, email address and what you write about your project.</p>
        <h2>Why we ask</h2>
        <p>To reply to your enquiry and to prepare a quote.</p>
        <h2>Questions about your details</h2>
        <p>Email <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
      </section>
    </>
  );
}
