import { notFound } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import h from "../../../../app/home.module.css";
import { Cards, Cta, Section } from "../../../../components/inner/Blocks";
import c from "../../../../components/inner/inner.module.css";
import { PageHead } from "../../../../components/sections/PageHead";
import { ProductGallery } from "../../../../components/sections/ProductGallery";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { allProducts } from "../../../../content/products";
import { siteUrl, whatsapp } from "../../../../content/site";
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

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name, description: detail.summary, image: photos.map((p) => `${siteUrl}${p}`), category: item.group.name }} />
      <PageHead title={`${name} in Kuwait`} intro={item.group.text} trail={[["Products", "/products"], [item.group.name, `/products/${group}`]]} />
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
              <Button label="Ask on WhatsApp" size="lg" href={`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(`Hello, I would like to ask about ${lower}.`)}`} />
            </div>
          </div>
        </div>
      </section>
      <Section title="Specifications" text="Every system is sized for the goods and the room, so figures are confirmed in your quotation.">
        <dl className={c.facts}>
          <div><dt>Load capacity</dt><dd>Worked out for your loads and layout</dd></div>
          <div><dt>Dimensions</dt><dd>Chosen to suit your floor area and height</dd></div>
          <div><dt>Material and finish</dt><dd>Stated in your quotation</dd></div>
          <div><dt>Family</dt><dd>{item.group.name}</dd></div>
        </dl>
      </Section>
      <Section title="Related products" tone="soft" link={[`All ${item.group.name.toLowerCase()}`, `/products/${group}`]}>
        <Cards items={related.map((p) => ({ href: `/products/${group}/${p.slug}`, name: p.name, text: p.detail.summary, photo: p.photos[0], alt: p.name }))} />
      </Section>
      <Cta title="Get a quotation for this product" query={`?product=${item.slug}`} />
    </>
  );
}
