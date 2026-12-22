"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Button } from "@astryxdesign/core/Button";
import h from "../../app/home.module.css";
import { whatsapp } from "../../content/site";
import { ctaFor, ctaPool } from "../../lib/photos";
import c from "./inner.module.css";

/* The invitation every page ends on: quote, WhatsApp or a phone call. */
export function Cta({ title = "Tell us about your space", text = "Send us the size and what you store, and we will come back with a proposal.", label = "Request a quote", query = "" }: { title?: string; text?: string; label?: string; query?: string }) {
  const path = usePathname();
  const photo = ctaFor(path);
  const card = useRef<HTMLDivElement>(null);

  // If the chosen picture is already used elsewhere on the page, show another one.
  useEffect(() => {
    const image = card.current?.querySelector("img");
    if (!image) return;
    const used = new Set([...document.querySelectorAll("img")].filter((img) => img !== image).map((img) => img.getAttribute("src")));
    if (!used.has(photo)) return;
    const other = ctaPool.find((choice) => !used.has(choice));
    if (other) {
      image.removeAttribute("srcset");
      image.setAttribute("src", other);
    }
  }, [photo]);

  return (
    <section className={h.section}>
      <div className={c.cta} data-anim="up" ref={card}>
        <Image src={photo} alt="" fill sizes="100vw" />
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className={c.actions}>
          <Button label={label} variant="primary" size="lg" href={`/request-a-quote${query}`} />
          <Button className={c.light} label="WhatsApp us" size="lg" href={`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.message)}`} />
        </div>
      </div>
    </section>
  );
}
