import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "../../../components/seo/JsonLd";
import { ArticleBody } from "../../../components/blog/ArticleBody";
import { Cards, Cta, Section } from "../../../components/inner/Blocks";
import { PageHead } from "../../../components/sections/PageHead";
import h from "../../../app/home.module.css";
import blog from "../../../components/blog/blog.module.css";
import { formatDate, posts, slugify, type Block } from "../../../content/blog";
import { allProducts } from "../../../content/products";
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

// Which products an article's readers are most likely to want next.
const related: Record<string, string[]> = { Products: ["heavy-duty", "mobile-shelving"], Design: ["heavy-duty", "mezzanine"], Services: ["heavy-duty", "cantilever"] };

const words = (body: Block[]) => body.flatMap((b) => ("items" in b ? b.items : [b.text])).join(" ").split(/\s+/).length;

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const headings = post.body.filter((b) => b.type === "h2").map((b) => ("text" in b ? b.text : ""));
  const links = headings.map((x) => <a key={x} href={`#${slugify(x)}`}>{x}</a>);
  const url = `${siteUrl}/blog/${post.slug}`;
  const shares = [
    ["WhatsApp", `https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`],
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`],
  ];

  // What search engines read about the article. Only what the post really has.
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription ?? post.summary,
    image: `${siteUrl}${post.cover}`,
    mainEntityOfPage: url,
    ...(post.date && { datePublished: post.date }),
    ...(post.author && { author: { "@type": "Person", name: post.author } }),
    publisher: { "@type": "Organization", name: "Al-Yousifi General Trading & Contracting Co." },
  };

  return (
    <>
      <JsonLd data={data} />
      <PageHead title={post.title} trail={[["Insights", "/blog"], [post.title, `/blog/${post.slug}`]]} />
      <section className={h.section}>
        <div className={blog.reading}>
          <article className={blog.article}>
            <p className={blog.articleMeta}>
              <Link className={blog.tag} href={`/blog/category/${slugify(post.category)}`}>{post.category}</Link>
              <span>{Math.max(1, Math.round(words(post.body) / 200))} min read</span>
              {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
              {post.author && <span>By {post.author}</span>}
            </p>
            <div className={blog.articleCover}>
              <Image src={post.cover} alt={post.coverAlt} fill priority sizes="(max-width: 900px) 100vw, 780px" />
            </div>
            <ArticleBody blocks={post.body} />
            <Link className={blog.back} href="/blog">All articles</Link>
          </article>
          <aside className={blog.contents}>
            {/* Open beside the article on wide screens, closed until asked for on a phone. */}
            <div className={blog.wide}>
              <strong>In this article</strong>
              <nav aria-label="Contents">{links}</nav>
            </div>
            <details className={blog.narrow}>
              <summary>In this article</summary>
              <nav aria-label="Contents">{links}</nav>
            </details>
            <div className={blog.share}>
              Share
              {shares.map(([name, href]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}
            </div>
          </aside>
        </div>
      </section>
      <Section title="Related products" tone="soft" link={["All products", "/products"]}>
        <Cards columns={2} items={(related[post.category] ?? related.Products).map((id) => allProducts.find((p) => p.slug === id)!).map((p) => ({ href: `/products/${p.group.slug}/${p.slug}`, name: p.name, text: p.detail.summary, photo: p.photos[0], alt: p.name }))} />
      </Section>
      <Cta title="Speak to us about your storage" />
    </>
  );
}
