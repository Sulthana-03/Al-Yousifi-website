import { company, contact } from "../../content/site";
import styles from "./TopStrip.module.css";

/* The thin line of facts above the menu: since when, phone, email, place. */
export function TopStrip() {
  return (
    <div className={styles.strip}>
      <p className={styles.since}>Established in Kuwait since {company.founded}</p>
      <ul className={styles.list}>
        <li><a href={contact.phoneHref}>{contact.phone}</a></li>
        <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
        <li><span>{company.city}</span></li>
      </ul>
    </div>
  );
}
