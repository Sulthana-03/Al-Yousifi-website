import { notFound } from "next/navigation";
import { PageHead } from "../../../../components/sections/PageHead";
import { ProductGallery } from "../../../../components/sections/ProductGallery";
import { QuoteBand } from "../../../../components/sections/QuoteBand";
import styles from "../../../../components/sections/site.module.css";
import { allProducts } from "../../../../content/products";
import { pageMeta } from "../../../../lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () =>
  allProducts.map((p) => ({ group: p.group.slug, product: p.slug }));

const find = (group: string, product: string) =>
  allProducts.find((p) => p.slug === product && p.group.slug === group);

export async function generateMetadata({ params }: PageProps<"/products/[group]/[product]">) {
  const { group, product } = await params;
  const item = find(group, product);
  if (!item) return {};
  return pageMeta({ title: item.name, description: item.detail.summary, path: `/products/${group}/${product}`, image: item.photos[0] });
}

export default async function Page({ params }: PageProps<"/products/[group]/[product]">) {
  const { group, product } = await params;
  const item = find(group, product);
  if (!item) notFound();

  return (
    <>
      <PageHead
        title={item.name}
        intro={item.detail.summary}
        trail={[["Products", "/products"], [item.group.name, `/products/${item.group.slug}`]]}
      />
      <section className={styles.section}>
        <div className={styles.product}>
          <div>
            <h2>What it offers</h2>
            <ul className={styles.points}>
              {item.detail.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            {item.detail.draft && <p className={styles.draft}>Draft description, to be confirmed by the company.</p>}
          </div>
          <ProductGallery name={item.name} photos={item.photos} />
        </div>
      </section>
      <QuoteBand product={item.slug} />
    </>
  );
}
