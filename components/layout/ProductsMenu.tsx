"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TopNavMegaMenu, TopNavMegaMenuItem } from "@astryxdesign/core/TopNav";
import { groups } from "../../content/products";
import styles from "./ProductsMenu.module.css";

/* The Products menu: one column for each product group, then a link to the whole range.
   It is built from the product content, so a new product shows here without editing this file. */
export function ProductsMenu() {
  const path = usePathname();
  // The menu opens on hover, so it is closed by building it afresh: after a link is chosen, when the page changes, and on Esc.
  const [round, setRound] = useState(0);
  // The pointer is still over the old panel when it closes, so the new menu ignores the pointer until it has moved away.
  const [locked, setLocked] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  const close = () => { setLocked(true); setRound((n) => n + 1); };
  useEffect(() => {
    if (!locked) return;
    const free = (event: Event) => {
      if (event.type === "pointermove" && wrap.current?.contains(event.target as Node)) return;
      setLocked(false);
    };
    document.addEventListener("pointermove", free);
    document.addEventListener("pointerdown", free);
    return () => {
      document.removeEventListener("pointermove", free);
      document.removeEventListener("pointerdown", free);
    };
  }, [locked]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    window.addEventListener("site:close-menus", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("site:close-menus", close);
    };
  }, []);

  return (
    <span ref={wrap} style={{ display: "contents", pointerEvents: locked ? "none" : undefined }}>
    <TopNavMegaMenu
      key={`${path}-${round}`}
      label="Products"
      items={
        <div className={styles.menu} onClick={(event) => { if ((event.target as Element).closest("a")) window.setTimeout(close, 60); }}>
          {groups.map((group) => (
            <ul key={group.slug} className={styles.column}>
              <li className={styles.group}>
                <TopNavMegaMenuItem title={group.name} href={`/products/${group.slug}`} />
              </li>
              {group.products.map((product) => (
                <li key={product.slug}>
                  <TopNavMegaMenuItem title={product.name} href={`/products/${group.slug}/${product.slug}`} />
                </li>
              ))}
            </ul>
          ))}
          <div className={styles.all}>
            <TopNavMegaMenuItem title="Explore all products" href="/products" />
          </div>
        </div>
      }
    />
    </span>
  );
}
