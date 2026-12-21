import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "../../../components/blog/ArticleBody";
import { PostCard } from "../../../components/blog/PostCard";
import { PageHead } from "../../../components/sections/PageHead";
import { QuoteBand } from "../../../components/sections/QuoteBand";
import styles from "../../../components/sections/site.module.css";
import blog from "../../../components/blog/blog.module.css";
import { formatDate, posts, slugify } from "../../../content/blog";
import { siteUrl } from "../../../content/site";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const title = post.seoTitle ?? `${post.title} | Al-Yousifi Storage Systems`;
  const description = post.seoDescription ?? post.summary;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description,
      url: `/blog/${post.slug}`,
      type: "article",
      images: [{ url: post.cover, alt: post.coverAlt }],
      ...(post.date && { publishedTime: post.date }),
    },
  };
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  // More to read: the same category first, then the rest.
  const related = [...posts.filter((p) => p !== post && p.category === post.category), ...posts.filter((p) => p !== post && p.category !== post.category)].slice(0, 3);

  // What search engines read about the article. Only what the post really has.
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription ?? post.summary,
    image: `${siteUrl}${post.cover}`,
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    ...(post.date && { datePublished: post.date }),
    ...(post.author && { author: { "@type": "Person", name: post.author } }),
    publisher: { "@type": "Organization", name: "Al-Yousifi General Trading & Contracting Co." },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <PageHead photo="/images/photos/site-walk.webp" title={post.title} trail={[["Blog", "/blog"]]} />
      <section className={styles.section}>
        <article className={blog.article}>
          <p className={blog.articleMeta}>
            <Link className={blog.tag} href={`/blog/category/${slugify(post.category)}`}>{post.category}</Link>
            {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
            {post.author && <span>By {post.author}</span>}
          </p>
          <div className={blog.articleCover}>
            <Image src={post.cover} alt={post.coverAlt} fill priority sizes="(max-width: 800px) 100vw, 760px" />
          </div>
          <ArticleBody blocks={post.body} />
          <Link className={blog.back} href="/blog">All articles</Link>
        </article>
        {related.length > 0 && (
          <aside className={`${blog.wrap} ${blog.related}`} aria-label="More articles">
            <h2>More to read</h2>
            <ul className={blog.cards}>
              {related.map((p) => <PostCard key={p.slug} post={p} />)}
            </ul>
          </aside>
        )}
      </section>
      <QuoteBand />
    </>
  );
}
