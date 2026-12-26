import Image from "next/image";
import Link from "next/link";
import h from "../../app/home.module.css";
import { Faq } from "../home/Faq";
import { Arrow } from "../home/ProductShowcase";
import c from "./inner.module.css";
import { CountUp } from "./CountUp";
export { Cta } from "./Cta";

export type Tone = "white" | "soft" | "dark";

/* One band of a page, with the home page's title, gold rule and optional pill link. */
export function Section({ title, text, link, tone = "white", id, photo, children }: { title?: string; text?: string; link?: [string, string]; tone?: Tone; id?: string; photo?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`${h.section} ${tone === "soft" ? h.soft : ""} ${tone === "dark" ? c.dark : ""} ${photo ? c.photoBand : ""}`}>
      {photo && <Image src={photo} alt="" fill sizes="100vw" />}
      {title && (
        <header className={h.headingRow} data-anim="up">
          <div>
            <h2 className={h.title}>{title}</h2>
            {text && <p>{text}</p>}
          </div>
          {link && (
            <Link className={h.viewAll} href={link[1]}>
              {link[0]}
              <Arrow />
            </Link>
          )}
        </header>
      )}
      {children}
    </section>
  );
}

/* A framed photograph beside the words. */
export function Split({ photo, alt, photo2, title, eyebrow, tone = "white", flip, children }: { eyebrow?: string; photo: string; alt: string; photo2?: string; title: string; tone?: Tone; flip?: boolean; children: React.ReactNode }) {
  const frame = (
    <div className={h.frame} data-anim={flip ? "right" : "left"}>
      <Image src={photo} alt={alt} fill sizes="(max-width: 900px) 100vw, 560px" />
    </div>
  );
  const picture = photo2 ? (
    <div className={c.collage}>
      {frame}
      <span className={c.inset} data-anim="right" style={{ "--i": 4 } as React.CSSProperties}><Image src={photo2} alt="" fill sizes="240px" /></span>
    </div>
  ) : frame;
  const words = (
    <div data-anim={flip ? "left" : "right"}>
      {eyebrow && <span className={c.eyebrow}>{eyebrow}</span>}
      <h2 className={h.title}>{title}</h2>
      {children}
    </div>
  );
  return (
    <section className={`${h.section} ${tone === "soft" ? h.soft : ""}`}>
      <div className={h.split}>
        {picture}
        {words}
      </div>
    </section>
  );
}

export type CardItem = { href?: string; name: string; text?: string; photo: string; alt?: string; tag?: string };

export function Card({ href, name, text, photo, alt = "", tag }: CardItem) {
  const body = (
    <>
      <span className={c.pic}>
        <Image src={photo} alt={alt} fill sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 390px" />
      </span>
      <span className={c.cardText}>
        <span>
          {tag && <span className={c.tag}>{tag}</span>}
          <span className={c.cardName}>{name}</span>
          {text && <span className={c.cardSub}>{text}</span>}
        </span>
        {href && (
          <span className={c.go} aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </span>
        )}
      </span>
    </>
  );
  return href ? <Link className={c.card} href={href}>{body}</Link> : <span className={c.card}>{body}</span>;
}

export function Cards({ items, columns = 3 }: { items: CardItem[]; columns?: 2 | 3 | 4 }) {
  return (
    <ul className={`${c.grid} ${columns === 2 ? c.two : columns === 4 ? c.four : ""}`}>
      {items.map((item, i) => (
        <li key={item.name + (item.href ?? "")} data-anim="up" style={{ "--i": i % 4 } as React.CSSProperties}>
          <Card {...item} />
        </li>
      ))}
    </ul>
  );
}

/* Short numbered points on a dark band. */
export function Steps({ items }: { items: (readonly [string, string])[] }) {
  return (
    <ol className={c.steps} style={{ "--cols": Math.min(items.length, 5) } as React.CSSProperties}>
      {items.map(([name, text], i) => (
        <li key={name} data-anim="up" style={{ "--i": i } as React.CSSProperties}>
          <h3>{name}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

/* Big figures. Use only numbers that are true and can be counted. */
export function Stats({ items }: { items: (readonly [string, string])[] }) {
  return (
    <dl className={c.stats}>
      {items.map(([value, label], i) => (
        <div key={label} data-anim="up" style={{ "--i": i } as React.CSSProperties}>
          <dt>{/^\d{1,2}$/.test(value) ? <CountUp value={Number(value)} /> : value}</dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  );
}

const icons = {
  time: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  plan: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6",
  stock: "M21 8 12 3 3 8m18 0-9 5m9-5v8l-9 5m0-8L3 8m9 5v8M3 8v8l9 5",
  shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Zm-3.5 9 2.5 2.5 4.5-5",
} as const;
export type WhyIcon = keyof typeof icons;

/* Reasons to choose us, each with a gold icon. */
export function Why({ items }: { items: (readonly [WhyIcon, string, string, string?, string?])[] }) {
  return (
    <ul className={c.why}>
      {items.map(([icon, name, text, photo, label], i) => (
        <li key={name} data-anim="up" className={photo ? c.withPhoto : undefined} style={{ "--i": i } as React.CSSProperties}>
          {photo && <span className={c.whyPhoto}><Image src={photo} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 300px" /></span>}
          <span className={c.icon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d={icons[icon]} /></svg></span>
          {label && <span className={c.whyLabel}>{label}</span>}
          <h3>{name}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Pills({ items }: { items: (readonly [string, string])[] }) {
  return (
    <ul className={c.pills}>
      {items.map(([label, href]) => (
        <li key={href}><Link href={href}>{label}</Link></li>
      ))}
    </ul>
  );
}

export function Features({ items, two }: { items: (readonly [string, string])[]; two?: boolean }) {
  return (
    <ul className={`${c.features} ${two ? c.two : ""}`}>
      {items.map(([name, text]) => (
        <li key={name} data-anim="up">
          <h3>{name}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Questions({ items, tone = "white", title = "Frequently asked questions" }: { items: { q: string; a: string }[]; tone?: Tone; title?: string }) {
  return (
    <Section title={title} tone={tone}>
      <Faq items={items} askLink />
    </Section>
  );
}
