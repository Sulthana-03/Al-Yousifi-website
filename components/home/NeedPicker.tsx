"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { HairlineFigure, type FigureName } from "../figures/HairlineFigure";
import h from "../../app/home.module.css";

const needs: { figure: FigureName; goods: string; answer: string; href: string }[] = [
  { figure: "racking", goods: "Goods on pallets", answer: "Heavy-duty, medium-duty, drive-in and twin bay racking.", href: "/products/pallet-racking" },
  { figure: "shelving", goods: "Files, parts and cartons", answer: "Bolted, bolt-free, long-span and mobile shelving.", href: "/products/shelving-systems" },
  { figure: "cantilever", goods: "Pipes, timber and long loads", answer: "Cantilever racking with open arms, loaded by forklift.", href: "/products/specialised-structures/cantilever" },
  { figure: "bins", goods: "Small loose items", answer: "Plastic bins, pallets and handling equipment.", href: "/products/accessories" },
];

export function NeedPicker() {
  const [chosen, setChosen] = useState(0);
  const need = needs[chosen];
  return (
    <div className={h.picker}>
      <div>
        <ul className={h.choices}>
          {needs.map((n, i) => (
            <li key={n.figure}>
              <button type="button" aria-pressed={i === chosen} onClick={() => setChosen(i)}>
                {n.goods}
              </button>
            </li>
          ))}
        </ul>
        <p aria-live="polite">{need.answer}</p>
        <Button label="See these products" variant="primary" size="lg" href={need.href} />
        <p className={h.hint}>
          Move your pointer over the drawing to try it. <Link href="/products">All products</Link>
        </p>
      </div>
      <div key={need.figure} className={h.stage}>
        <HairlineFigure name={need.figure} />
      </div>
    </div>
  );
}
