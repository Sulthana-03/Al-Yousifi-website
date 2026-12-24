import Image from "next/image";
import Link from "next/link";
import { isLive } from "../../lib/live";
import c from "./inner.module.css";

type Use = { sector: string; text: string; href: string; industry: string };

// One small line drawing for each industry.
const icons: Record<string, string> = {
  "warehousing-logistics": "M3 21V9l9-5 9 5v12M3 21h18M8 21v-7h8v7M8 17h8",
  "retail-supermarkets": "M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0",
  healthcare: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
  "archives-records": "M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  "government-education": "M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18",
};

/* Where a single product is used: one card for each industry, all in view at once.
   Used on product pages, where a picture would only repeat the product shown above. */
export function UseCards({ items }: { items: Use[] }) {
  return (
    <ul className={c.useCards} style={{ "--n": items.length } as React.CSSProperties}>
      {items.map((u, i) => (
        <li key={u.sector + i} data-anim="up" style={{ "--i": i } as React.CSSProperties}>
          <Image className={c.useBg} src="/images/photos/forklift-aisle.webp" alt="" fill sizes="(max-width: 900px) 100vw, 400px" />
          <span className={c.useIcon} aria-hidden>
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icons[u.industry] ?? icons["warehousing-logistics"]} /></svg>
          </span>
          <h3>In {u.sector.toLowerCase()}</h3>
          <p>{u.text}</p>
          {/* The link shows only once the page it points to can be opened. */}
          {isLive(u.href) && <Link href={u.href} className={c.useLink}><span className={c.useLabel}>See {u.sector.toLowerCase()} storage</span> <span className={c.useArrow} aria-hidden>→</span></Link>}
        </li>
      ))}
    </ul>
  );
}
