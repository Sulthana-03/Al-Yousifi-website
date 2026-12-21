import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogChips } from "../../../../components/blog/BlogChips";
import { PostList } from "../../../../components/blog/PostList";
import { PageHead } from "../../../../components/sections/PageHead";
import styles from "../../../../components/sections/site.module.css";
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
      <PageHead photo="/images/photos/site-walk.webp" title={found.name} intro="Blog articles in this category." trail={[["Blog", "/blog"]]} />
      <section className={styles.section}>
        <div className={blog.wrap}>
          <BlogChips current={found.slug} />
          <PostList posts={posts.filter((p) => p.category === found.name)} />
        </div>
      </section>
    </>
  );
}
