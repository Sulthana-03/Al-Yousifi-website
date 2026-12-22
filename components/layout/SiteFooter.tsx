import Image from "next/image";
import Link from "next/link";
import logo from "../../public/images/brand/logo.webp";
import { groups } from "../../content/products";
import { companyLinks, contact } from "../../content/site";
import { SocialLinks } from "./SocialLinks";
import styles from "./SiteFooter.module.css";

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Image className={styles.backdrop} src="/images/photos/footer-racking.webp" alt="" fill sizes="100vw" />
      <div className={styles.panel}>
        <div className={styles.inner}>
          <div>
            <Link href="/" className={styles.logo}>
              <Image src={logo} alt="Al-Yousifi home" />
            </Link>
            <p className={styles.name}>Al-Yousifi General Trading &amp; Contracting Co.</p>
            <p>Part of the Easa Husain Al-Yousifi &amp; Sons group.</p>
            <SocialLinks />
          </div>
          <nav aria-label="Product groups">
            <h2>Products</h2>
            {groups.map((group) => (
              <Link key={group.slug} href={`/products/${group.slug}`}>{group.name}</Link>
            ))}
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <div className={styles.pair}>
              {companyLinks.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </div>
          </nav>
          <address>
            <h2>Contact</h2>
            <a href={contact.phoneHref}>
              <Icon path="M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" />
              {contact.phone}
            </a>
            <span>
              <Icon path="M7 8V3h10v5M5 8h14a2 2 0 0 1 2 2v7h-4M7 17H3v-7a2 2 0 0 1 2-2M7 14h10v7H7z" />
              Fax {contact.fax}
            </span>
            <a href={`mailto:${contact.email}`}>
              <Icon path="M3 6h18v12H3zM3 7l9 7 9-7" />
              {contact.email}
            </a>
            <span>
              <Icon path="M12 21s7-6.500 7-11a7 7 0 0 0-14 0c0 4.500 7 11 7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z" />
              {contact.address}
            </span>
          </address>
        </div>
        <div className={styles.base}>
          <span>© 2026 Al-Yousifi General Trading &amp; Contracting Co.</span>
          <Link href="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
