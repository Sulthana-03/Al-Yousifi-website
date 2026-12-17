"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { allProducts, groups } from "../../content/products";
import h from "../../app/home.module.css";

// A diagonal arrow in a ring; it turns and fills when its card or button is pointed at.
export function Arrow() {
  return (
    <span className={h.arrow}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
    </span>
  );
}

const tabs = [{ slug: "all", name: "All products" }, ...groups];

// "All products" is a sample, two from each family, one family per column. It leads with each
// family's second product, so it does not open on the same picture as a family's own tab.
const sample = [1, 0].flatMap((n) => groups.map((g) => allProducts.filter((p) => p.group.slug === g.slug)[n]));

export function ProductShowcase() {
  const [chosen, setChosen] = useState("all");
  // Fetch every tab's photograph early, so choosing a tab never shows an empty frame.
  // They wait for the loading screen, so they do not slow the first view.
  useEffect(() => {
    const fetchAll = () => allProducts.forEach((p) => { new window.Image().src = p.photos[0]; });
    if (document.documentElement.dataset.ready) fetchAll();
    else window.addEventListener("site-ready", fetchAll, { once: true });
    return () => window.removeEventListener("site-ready", fetchAll);
  }, []);
  const shown = chosen === "all" ? sample : allProducts.filter((p) => p.group.slug === chosen);
  return (
    <>
      <ul className={h.tabs}>
        {tabs.map((t) => (
          <li key={t.slug}>
            <button type="button" aria-pressed={t.slug === chosen} onClick={() => setChosen(t.slug)}>
              {t.name}
            </button>
          </li>
        ))}
      </ul>
      {/* The key restarts the entrance each time another family is chosen. */}
      <ul key={chosen} className={h.products}>
        {shown.map((p, i) => (
          <li key={p.slug} style={{ animationDelay: `${i * 40}ms` }}>
            <Link href={`/products/${p.group.slug}/${p.slug}`}>
              <span className={h.productPhoto}>
                <Image src={p.photos[0]} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 300px" />
              </span>
              <span className={h.productFoot}>
                <span className={h.productName}>{p.name}</span>
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
