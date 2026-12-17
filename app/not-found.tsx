import { Button } from "@astryxdesign/core/Button";
import { PageHead } from "../components/sections/PageHead";
import styles from "../components/sections/site.module.css";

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
