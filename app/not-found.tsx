import { Button } from "@astryxdesign/core/Button";
import { PageHead } from "../components/PageHead";
import styles from "../components/site.module.css";

export default function NotFound() {
  return (
    <>
      <PageHead title="Page not found" intro="The address may have changed." />
      <section className={styles.section}>
        <Button label="Back to home" variant="primary" href="/" />
      </section>
    </>
  );
}
