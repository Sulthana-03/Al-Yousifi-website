import Image from "next/image";
import Link from "next/link";
import logo from "../../public/brand/logo.png";
import { groups } from "../../content/products";
import { companyLinks, contact } from "../../content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <Link href="/" className={styles.logo}>
            <Image src={logo} alt="Al-Yousifi home" />
          </Link>
          <p className={styles.name}>Al-Yousifi General Trading &amp; Contracting Co.</p>
          <p>Part of the Easa Husain Al-Yousifi &amp; Sons group.</p>
        </div>
        <nav aria-label="Product groups">
          <h2>Products</h2>
          {groups.map((group) => (
            <Link key={group.slug} href={`/products/${group.slug}`}>{group.name}</Link>
          ))}
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          {companyLinks.map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
        <address>
          <h2>Contact</h2>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <span>Fax {contact.fax}</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.address}</span>
        </address>
      </div>
      <div className={styles.base}>
        <span>© 2026 Al-Yousifi General Trading &amp; Contracting Co.</span>
        <span>
          Some photos: <a href="https://commons.wikimedia.org/wiki/File:Industrial_Mezzanine_Floor.jpg">Robert Plant</a>,{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Pallet-collars.jpg">Andrey95k</a>,{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Grip_Strut.jpg">ARLeB</a>,{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Bright_blue_plastic_pallet_overturned_on_the_ground.jpg">Ser Amantio di Nicolao</a>, Wikimedia Commons, CC BY-SA.
        </span>
        <Link href="/privacy">Privacy policy</Link>
      </div>
    </footer>
  );
}
