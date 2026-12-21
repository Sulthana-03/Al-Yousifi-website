"use client";

import Image from "next/image";
import { useState } from "react";
import { industries } from "../../content/industries";
import s from "./sections.module.css";

/* A plain list of the sectors, and one large photograph that follows the row you point at, tap or tab to.
   The first sector is open to begin with. */
export function IndustryShowcase() {
  const [active, setActive] = useState(0);
  
  return (
    <div className={s.stage} data-anim="up">
      <ul className={s.list}>
        {industries.map((x, i) => (
          <li key={x.slug} className={`${s.item} ${i === active ? s.on : ""}`}>
            <button type="button" className={s.pick} aria-pressed={i === active} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
              <span className={s.no} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span>{x.name}</span>
              <svg className={s.go} viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </button>
            <div className={s.body}>
              <div><p>{x.text}</p></div>
            </div>
          </li>
        ))}
      </ul>
      <div className={s.photos}>
        {industries.map((x, i) => (
          <Image key={x.slug} className={i === active ? s.shown : ""} src={x.photo} alt={i === active ? x.alt : ""} fill sizes="(max-width: 960px) 100vw, 700px" priority={i === 0} />
        ))}
        <p className={s.caption} aria-hidden="true">
          <strong>{industries[active].name}</strong>
        </p>
      </div>
    </div>
  );
}
