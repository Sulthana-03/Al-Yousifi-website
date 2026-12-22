"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import c from "./inner.module.css";

type Use = { sector: string; text: string; photo: string; alt: string; href: string };

/* One sector at a time: tabs on top, a large picture and a short account below.
   Every panel stays in the page's HTML (hidden, not removed), so search engines read all of them. */
export function UseTabs({ items }: { items: Use[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (to: number) => {
    const next = (to + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={c.useTabs}>
      <div className={c.tabList} role="tablist" aria-label="Where it is used">
        {items.map((u, i) => (
          <button
            key={u.sector + i}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`use-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`use-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); move(i + 1); }
              if (e.key === "ArrowLeft") { e.preventDefault(); move(i - 1); }
              if (e.key === "Home") { e.preventDefault(); move(0); }
              if (e.key === "End") { e.preventDefault(); move(items.length - 1); }
            }}
          >
            {u.sector}
          </button>
        ))}
      </div>
      {items.map((u, i) => (
        <div key={u.sector + i} className={c.tabPanel} role="tabpanel" id={`use-panel-${i}`} aria-labelledby={`use-tab-${i}`} hidden={i !== active}>
          <div className={c.tabPhoto}>
            <Image src={u.photo} alt={u.alt} fill sizes="(max-width: 900px) 100vw, 640px" />
          </div>
          <div className={c.tabText}>
            <h3>In {u.sector.toLowerCase()}</h3>
            <p>{u.text}</p>
            <Link href={u.href} className={c.useLink}><span className={c.useLabel}>See {u.sector.toLowerCase()} storage</span> <span className={c.useArrow} aria-hidden>→</span></Link>
          </div>
        </div>
      ))}
    </div>
  );
}
