import { Suspense } from "react";
import { EnquiryForm } from "../../components/forms/EnquiryForm";
import { PageHead } from "../../components/sections/PageHead";
import styles from "../../components/sections/site.module.css";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Request a quote", description: "Tell us what you store and how much room you have, and Al-Yousifi will come back with a proposal for racking or shelving in Kuwait.", path: "/request-a-quote" });

export default function Page() {
  return (
    <>
      <PageHead figure="cantilever" title="Request a quote" intro="Tell us what you store and how much room you have." />
      <section className={styles.section}>
        <Suspense>
          <EnquiryForm kind="quote" />
        </Suspense>
      </section>
    </>
  );
}
