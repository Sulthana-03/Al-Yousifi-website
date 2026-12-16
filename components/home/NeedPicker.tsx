"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { allProducts, groups } from "../../content/products";
import h from "../../app/home.module.css";

const productsIn = (slug: string) =>
  groups
    .find((g) => g.slug === slug)!
    .products.map((p) => ({ name: p.name, photo: p.photos[0], href: `/products/${slug}/${p.slug}` }));

const needs = [
  { goods: "Goods on pallets", photo: "p4", text: "Racking that holds pallets high and keeps the aisles clear.", href: "/products/pallet-racking", items: productsIn("pallet-racking") },
  { goods: "Files, parts and cartons", photo: "p6", text: "Shelving for things that people pick and carry by hand.", href: "/products/shelving-systems", items: productsIn("shelving-systems") },
  {
    goods: "Pipes, timber and long loads",
    photo: "p5",
    text: "Cantilever racking with open arms, loaded by forklift.",
    href: "/products/specialised-structures/cantilever",
    items: allProducts
      .filter((p) => p.slug === "cantilever")
      .map((p) => ({ name: p.name, photo: p.photos[1], href: `/products/${p.group.slug}/${p.slug}` })),
  },
  { goods: "Small loose items", photo: "p3", text: "Bins, pallets and the equipment around them.", href: "/products/accessories", items: productsIn("accessories") },
];

export function NeedPicker() {
  const [chosen, setChosen] = useState(0);
  const need = needs[chosen];
  return (
    <>
      <ul className={h.choices}>
        {needs.map((n, i) => (
          <li key={n.goods}>
            <button type="button" aria-pressed={i === chosen} onClick={() => setChosen(i)}>
              <Image src={`/photos/products/${n.photo}.jpg`} alt="" width={72} height={80} />
              {n.goods}
            </button>
          </li>
        ))}
      </ul>
      <div key={need.goods} className={h.answer}>
        <div className={h.answerPhoto}>
          <Image src={`/photos/products/${need.photo}.jpg`} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" />
        </div>
        <div className={h.answerText} aria-live="polite">
          <h3>{need.goods}</h3>
          <p>{need.text}</p>
          <ul>
            {need.items.map((item) => (
              <li key={item.name}>
                <Link href={item.href}>
                  <Image src={item.photo} alt="" width={56} height={56} />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <Button label="See these products" variant="primary" size="lg" href={need.href} />
        </div>
      </div>
    </>
  );
}
