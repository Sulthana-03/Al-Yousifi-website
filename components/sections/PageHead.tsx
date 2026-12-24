import Image from "next/image";
import Link from "next/link";
import { siteUrl } from "../../content/site";
import { heroFor } from "../../lib/photos";
import { Motion } from "../home/Motion";
import { JsonLd } from "../seo/JsonLd";
import c from "../inner/inner.module.css";

type Props = { title: string; intro?: string; trail?: [string, string][]; photo?: string; children?: React.ReactNode };

/* The opening banner of every inner page: photograph, breadcrumbs, the H1 and any buttons.
   A new line in the title (\n) starts a new line in the heading. */
export function PageHead({ title, intro, trail = [], photo, children }: Props) {
  const crumbs: [string, string][] = [["Home", "/"], ...trail];
  const picture = photo ?? heroFor(crumbs[crumbs.length - 1][1]);
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${href === "/" ? "" : href}` })),
  };
  return (
    <div className={c.hero}>
      <Motion />
      <JsonLd data={[data]} />
      <Image src={picture} alt="" fill priority sizes="100vw" />
      <nav aria-label="Breadcrumb" className={c.crumbs}>
        <ol>
          {crumbs.map(([name, href], i) => (
            <li key={href}>{i === crumbs.length - 1 && i > 0 ? <span aria-current="page">{name}</span> : <Link href={href}>{name}</Link>}</li>
          ))}
        </ol>
      </nav>
      <h1>{title.split("\n").map((line, i) => (i ? <span key={i}> <br />{line}</span> : line))}</h1>
      {intro && <p className={c.intro}>{intro}</p>}
      {children && <div className={c.heroActions}>{children}</div>}
    </div>
  );
}
