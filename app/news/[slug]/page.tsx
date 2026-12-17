import { notFound } from "next/navigation";
import { PageHead } from "../../../components/sections/PageHead";
import styles from "../../../components/sections/site.module.css";
import { news } from "../../../content/site";

export const dynamicParams = false;
export const generateStaticParams = () => news.map((n) => ({ slug: n.slug }));

export default async function Page({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) notFound();

  return (
    <>
      <PageHead title={item.title} intro={item.label} trail={[["News", "/news"]]} />
      <section className={styles.section}>
        <p>{item.summary}</p>
      </section>
    </>
  );
}
