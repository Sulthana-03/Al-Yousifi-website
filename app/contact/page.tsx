import Image from "next/image";
import { Suspense } from "react";
import { EnquiryForm } from "../../components/forms/EnquiryForm";
import { PageHead } from "../../components/sections/PageHead";
import styles from "../../components/sections/site.module.css";
import { contact } from "../../content/site";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Contact", description: "Call, email or visit Al-Yousifi in the Shuwaikh Industrial Area, Kuwait, for racking and shelving enquiries.", path: "/contact" });

export default function Page() {
  return (
    <>
      <PageHead figure="bins" title="Contact us" intro="Call, email or send us a message." />
      <section className={styles.section}>
        <div className={styles.split}>
          <div>
            <h2>Details</h2>
            <ul className={styles.points}>
              <li>Phone <a href={contact.phoneHref}>{contact.phone}</a></li>
              <li>Fax {contact.fax}</li>
              <li>Email <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li>{contact.address}</li>
            </ul>
            <div className={`${styles.photo} ${styles.stackedPhoto}`}>
              <Image src="/images/photos/forklift-aisle.webp" alt="A forklift working between tall pallet racks" fill sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div>
            <h2>Send a message</h2>
            <Suspense>
              <EnquiryForm kind="contact" />
            </Suspense>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <iframe
          className={styles.map}
          title="Map of Shuwaikh Industrial Area, Kuwait"
          src="https://www.google.com/maps?q=Shuwaikh+Industrial+Area,+Kuwait&output=embed"
          loading="lazy"
        />
      </section>
    </>
  );
}
