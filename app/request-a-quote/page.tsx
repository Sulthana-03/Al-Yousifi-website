import { Suspense } from "react";
import { EnquiryForm } from "../../components/forms/EnquiryForm";
import { PageHead } from "../../components/sections/PageHead";
import styles from "../../components/sections/site.module.css";

export const metadata = { title: "Request a quote | Al-Yousifi Storage Systems" };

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
