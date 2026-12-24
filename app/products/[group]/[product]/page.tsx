import { notFound } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import h from "../../../../app/home.module.css";
import { Cards, Cta, Questions, Section } from "../../../../components/inner/Blocks";
import c from "../../../../components/inner/inner.module.css";
import { UseCards } from "../../../../components/inner/UseCards";
import { PageHead } from "../../../../components/sections/PageHead";
import { ProductGallery } from "../../../../components/sections/ProductGallery";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { allProducts } from "../../../../content/products";
import { productPages, type Icon } from "../../../../content/productPages";
import { siteUrl, whatsapp } from "../../../../content/site";
import { heroFor } from "../../../../lib/photos";
import { pageMeta } from "../../../../lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => allProducts.map((p) => ({ group: p.group.slug, product: p.slug }));

const find = (group: string, product: string) => allProducts.find((p) => p.slug === product && p.group.slug === group);

export async function generateMetadata({ params }: PageProps<"/products/[group]/[product]">) {
  const { group, product } = await params;
  const item = find(group, product);
  if (!item) return {};
  return pageMeta({ title: `${item.name} in Kuwait`, description: item.detail.summary, path: `/products/${group}/${product}`, image: item.photos[0] });
}

export default async function Page({ params }: PageProps<"/products/[group]/[product]">) {
  const { group, product } = await params;
  const item = find(group, product);
  if (!item) notFound();
  const { name, detail, photos } = item;
  const related = item.group.products.filter((p) => p.slug !== item.slug).slice(0, 3);
  const lower = name.toLowerCase();
  const extra = productPages[item.slug];
  const icons: Record<Icon, string> = {
    load: "M12 3v4M5 21h14M7 21l2-11h6l2 11M9 10a3 3 0 1 1 6 0",
    size: "M3 17 17 3l4 4L7 21zM8 12l2 2M11 9l2 2M14 6l2 2",
    layers: "M12 3 3 8l9 5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5",
    grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    check: "M20 6 9 17l-5-5",
    arrow: "M5 12h14M13 6l6 6-6 6",
  };
  const specs = extra?.specs ?? [];

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name, description: detail.summary, image: photos.map((p) => `${siteUrl}${p}`), category: item.group.name }} />
      <PageHead photo={heroFor(`/products/${group}/${item.slug}`)} title={`${name}\nin Kuwait`} intro={item.group.text} trail={[["Products", "/products"], [item.group.name, `/products/${group}`]]} />
      <section className={h.section}>
        <div className={h.split} style={{ alignItems: "start" }}>
          <ProductGallery name={name} photos={photos} />
          <div>
            <h2 className={h.title}>{name}</h2>
            <p>{detail.summary}</p>
            <ul className={c.ticks}>
              {detail.points.slice(0, 4).map((point) => <li key={point}>{point}</li>)}
            </ul>
            <div className={c.actions}>
              <Button label="Request a quote" variant="primary" size="lg" href={`/request-a-quote?product=${item.slug}`} />
              <Button className={c.grey} label="Ask on WhatsApp" size="lg" href={`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(`Hello, I would like to ask about ${lower}.`)}`} />
            </div>
          </div>
        </div>
      </section>
      <Section title="Specifications" tone="soft" text="What it is and what it suits. Sizes, loads and finish are confirmed in your quotation.">
        <dl className={c.specs}>
          {specs.map(([label, value, icon], i) => (
            <div key={label} data-anim="up" style={{ "--i": i } as React.CSSProperties}>
              <span className={c.specIcon} aria-hidden>
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icons[icon]} /></svg>
              </span>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Section>
      {extra && (
        <Section title="Where it is used">
          <UseCards items={extra.uses.map(([sector, industry, text]) => ({ sector, industry, text, href: `/industries/${industry}` }))} />
        </Section>
      )}
      {extra && <Questions items={extra.faqs} tone="soft" title={`${name}: your questions`} />}
      <Section title="Related products" link={[`All ${item.group.name.toLowerCase()}`, `/products/${group}`]}>
        <Cards items={related.map((p) => ({ href: `/products/${group}/${p.slug}`, name: p.name, text: p.detail.summary, photo: p.photos[0], alt: p.name }))} />
      </Section>
      <Cta title="Get a quotation for this product" query={`?product=${item.slug}`} />
    </>
  );
}
