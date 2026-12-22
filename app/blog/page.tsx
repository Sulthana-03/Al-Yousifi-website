import { Cards, Cta, Section, Split } from "../../components/inner/Blocks";
import { BlogChips } from "../../components/blog/BlogChips";
import blog from "../../components/blog/blog.module.css";
import { PageHead } from "../../components/sections/PageHead";
import { Button } from "@astryxdesign/core/Button";
import { posts } from "../../content/blog";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({ title: "Warehouse Storage Insights and Racking Guides", description: "Guides on racking, shelving and storage planning from Al-Yousifi in Kuwait.", path: "/blog" });

export default function Page() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHead title="Warehouse storage insights and racking guides" trail={[["Insights", "/blog"]]} intro="Short, practical guides to help you plan your storage." />
      <Split title={featured.title} photo={featured.cover} alt={featured.coverAlt}>
        <p>{featured.summary}</p>
        <Button label="Read the guide" variant="primary" size="lg" href={`/blog/${featured.slug}`} />
      </Split>
      <Section title="Latest articles" tone="soft">
        <div className={blog.wrap}>
          <BlogChips />
          <Cards columns={3} items={rest.map((p) => ({ href: `/blog/${p.slug}`, name: p.title, text: p.summary, photo: p.cover, alt: p.coverAlt, tag: p.category }))} />
        </div>
      </Section>
      <Cta title="Get advice on your storage project" />
    </>
  );
}
