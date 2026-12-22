import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogChips } from "../../../../components/blog/BlogChips";
import { Cards, Cta, Section } from "../../../../components/inner/Blocks";
import { PageHead } from "../../../../components/sections/PageHead";
import blog from "../../../../components/blog/blog.module.css";
import { categories, posts } from "../../../../content/blog";

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: PageProps<"/blog/category/[category]">): Promise<Metadata> {
  const { category } = await params;
  const found = categories.find((c) => c.slug === category);
  if (!found) return {};
  const title = `${found.name} articles | Al-Yousifi Storage Systems`;
  const description = `Blog articles about ${found.name.toLowerCase()} from Al-Yousifi General Trading & Contracting in Kuwait.`;
  return { title, description, alternates: { canonical: `/blog/category/${found.slug}` }, openGraph: { title, description, url: `/blog/category/${found.slug}`, type: "website" } };
}

export default async function Page({ params }: PageProps<"/blog/category/[category]">) {
  const { category } = await params;
  const found = categories.find((c) => c.slug === category);
  if (!found) notFound();

  return (
    <>
      <PageHead title={`${found.name} articles`} intro="Guides in this category." trail={[["Insights", "/blog"], [found.name, `/blog/category/${found.slug}`]]} />
      <Section tone="soft">
        <div className={blog.wrap}>
          <BlogChips current={found.slug} />
          <Cards items={posts.filter((p) => p.category === found.name).map((p) => ({ href: `/blog/${p.slug}`, name: p.title, text: p.summary, photo: p.cover, alt: p.coverAlt, tag: p.category }))} />
        </div>
      </Section>
      <Cta title="Get advice on your storage project" />
    </>
  );
}
