import Image from "next/image";
import { Button } from "@astryxdesign/core/Button";
import styles from "./site.module.css";

export function QuoteBand({ product }: { product?: string }) {
  return (
    <section className={`${styles.section} ${styles.onPhoto} ${styles.band}`}>
      <Image src="/images/photos/racking-run.webp" alt="" fill sizes="100vw" />
      <div className={styles.split}>
        <h2>Tell us about your space</h2>
        <div className={styles.lead}>
          <p>Send us the size and what you store, and we will come back with a proposal.</p>
          <Button
            label="Request a quote"
            variant="primary"
            size="lg"
            href={product ? `/request-a-quote?product=${product}` : "/request-a-quote"}
          />
        </div>
      </div>
    </section>
  );
}
