"use client";

import Image from "next/image";
import { useState } from "react";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Card, type CardItem } from "./Blocks";
import c from "./inner.module.css";

/* Chips that narrow a grid. Everything stays in the page's HTML, so links are read by search engines. */
function Chips({ options, value, onChange, label }: { options: string[]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div className={c.chips} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  );
}

export function FilterCards({ items, filters, label, search }: { items: (CardItem & { group: string })[]; filters: string[]; label: string; search?: boolean }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  // Name only: every typed word must be the start of a word in the product name.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const nameWords = { test: (name: string, w: string) => name.toLowerCase().split(/[^a-z0-9]+/).some((n) => n.startsWith(w)) };
  const matchQuery = (i: (typeof items)[number]) => words.every((w) => nameWords.test(i.name, w));
  const match = (i: (typeof items)[number]) => (filter === "All" || i.group === filter) && matchQuery(i);
  const count = items.filter(match).length;
  const inGroup = (g: string) => items.filter((i) => (g === "All" || i.group === g) && matchQuery(i)).length;
  const note = <p role="status" className={c.note}>{count ? `${count} shown` : "Nothing matches. Try another word, or ask us."}</p>;
  const grid = (
    <ul className={c.grid}>
      {items.map((item) => (
        <li key={item.name} hidden={!match(item)}>
          <Card {...item} />
        </li>
      ))}
    </ul>
  );

  if (!search) {
    return (
      <>
        <div className={c.tools}>
          <Chips label={label} options={["All", ...filters]} value={filter} onChange={setFilter} />
        </div>
        {note}
        {grid}
      </>
    );
  }

  return (
    <div className={c.shelf}>
      <aside className={c.sidebar} aria-label="Filter products">
        <div className={c.search}>
          <TextInput label="Search products" isLabelHidden size="lg" placeholder="Search products" value={query} onChange={setQuery} />
        </div>
        <h3>Category</h3>
        <div className={c.cats} role="group" aria-label={label}>
          {["All", ...filters].map((o) => (
            <button key={o} type="button" aria-pressed={o === filter} onClick={() => setFilter(o)}>
              <span>{o}</span>
              <em>{inGroup(o)}</em>
            </button>
          ))}
        </div>
      </aside>
      <div className={c.results}>
        {note}
        {grid}
      </div>
    </div>
  );
}

export function FilterLogos({ items, filters }: { items: { file: number; name: string; group: string }[]; filters: string[] }) {
  const [filter, setFilter] = useState("All");
  return (
    <>
      <div className={c.tools}>
        <Chips label="Filter clients by sector" options={["All", ...filters]} value={filter} onChange={setFilter} />
      </div>
      <ul className={c.logos}>
        {items.map((x) => (
          <li key={x.file} hidden={filter !== "All" && x.group !== filter}>
            <Image src={`/images/clients/${x.file}.webp`} alt={x.name} width={160} height={96} />
          </li>
        ))}
      </ul>
    </>
  );
}
