import Image from "next/image";
import Link from "next/link";
import { groups } from "../../content/products";
import h from "../../app/home.module.css";

// A diagonal arrow in a ring; it turns and fills when its card or button is pointed at.
export function Arrow() {
  return (
    <span className={h.arrow}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
    </span>
  );
}

// One card per product family; each opens that family's own page.
export function ProductShowcase() {
  return (
    <ul className={h.products}>
      {groups.map((g) => (
        <li key={g.slug}>
          <Link href={`/products/${g.slug}`}>
            <span className={h.productPhoto}>
              <Image src={g.photo ?? g.products[0].photos[0]} alt={g.alt ?? g.name} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 300px" />
            </span>
            <span className={h.productFoot}>
              <span>
                <span className={h.productName}>{g.name}</span>
                <span className={h.productText}>{g.text}</span>
              </span>
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
