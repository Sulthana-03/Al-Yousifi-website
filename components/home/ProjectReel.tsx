"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import s from "./sections.module.css";

type Item = { work: string; client: string; photo: string; slug: string };

/* Tall photographs in one row that scrolls sideways: by touch, trackpad or keyboard.
   A thin bar under it shows how far along you are. */
export function ProjectReel({ items }: { items: Item[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0.25);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.max(0.12, (el.scrollLeft + el.clientWidth) / el.scrollWidth) : 1);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <div className={s.reel} data-anim="up">
      <ul ref={track} className={s.track} onScroll={measure} tabIndex={0} aria-label="Featured projects. Scroll sideways to see more.">
        {items.map((item) => (
          <li key={item.client + item.work} className={s.slide}>
            <Link href={`/projects/${item.slug}`}>
              <span className={s.slidePhoto}>
                <Image src={item.photo} alt="" fill sizes="340px" />
              </span>
              <span className={s.slideText}>
                <h3>{item.work}</h3>
                <p>{item.client}</p>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={s.controls}>
        <span className={s.bar} aria-hidden="true"><span style={{ "--p": progress } as React.CSSProperties} /></span>
      </div>
    </div>
  );
}
