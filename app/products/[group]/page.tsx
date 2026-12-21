import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HairlineFigure } from "../../../components/figures/HairlineFigure";
import { PageHead } from "../../../components/sections/PageHead";
import { QuoteBand } from "../../../components/sections/QuoteBand";
import styles from "../../../components/sections/site.module.css";
import { groups } from "../../../content/products";
import { pageMeta } from "../../../lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => groups.map((g) => ({ group: g.slug }));

export async function generateMetadata({ params }: PageProps<"/products/[group]">) {
  const { group } = await params;
  const found = groups.find((g) => g.slug === group);
  if (!found) return {};
  return pageMeta({ title: found.name, description: found.text, path: `/products/${group}`, ...(found.photo && { image: found.photo }) });
}

export default async function Page({ params }: PageProps<"/products/[group]">) {
  const { group: slug } = await params;
  const group = groups.find((g) => g.slug === slug);
  if (!group) notFound();

  return (
    <>
      <PageHead title={group.name} intro={group.text} figure={group.figure} trail={[["Products", "/products"]]} />
      <section className={styles.section}>
        <ul className={styles.cards}>
          {group.products.map((product) => (
            <li key={product.slug} className="">
              {!product.photos[0] && (
                <div className={styles.drawing}>
                  <HairlineFigure name={group.figure} />
                </div>
              )}
              {product.photos[0] && (
                <div className={styles.photo}>
                  <Image src={product.photos[0]} alt={product.name} fill sizes="(max-width: 700px) 100vw, 400px" />
                </div>
              )}
              <h2>
                <Link href={`/products/${group.slug}/${product.slug}`}>{product.name}</Link>
              </h2>
              <p>{product.detail.summary}</p>
              {product.detail.draft && <p><span className={styles.draft}>Draft description</span></p>}
            </li>
          ))}
        </ul>
      </section>
      <QuoteBand />
    </>
  );
}
