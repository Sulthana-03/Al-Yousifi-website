"use client";

import { TopNavMegaMenu, TopNavMegaMenuItem } from "@astryxdesign/core/TopNav";
import { groups } from "../../content/products";
import styles from "./ProductsMenu.module.css";

/* The Products menu: one column for each product group, then a link to the whole range.
   It is built from the product content, so a new product shows here without editing this file. */
export function ProductsMenu() {
  return (
    <TopNavMegaMenu
      label="Products"
      items={
        <div className={styles.menu}>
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
  );
}
