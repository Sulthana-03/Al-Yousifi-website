import type { Metadata } from "next";
import { BlogChips } from "../../components/blog/BlogChips";
import { PostList } from "../../components/blog/PostList";
import { PageHead } from "../../components/sections/PageHead";
import styles from "../../components/sections/site.module.css";
import blog from "../../components/blog/blog.module.css";
import { posts } from "../../content/blog";

const description = "Articles on racking, shelving and storage planning from Al-Yousifi General Trading & Contracting in Kuwait.";

export const metadata: Metadata = {
  title: "Blog | Al-Yousifi Storage Systems",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog | Al-Yousifi Storage Systems", description, url: "/blog", type: "website", images: ["/images/photos/site-walk.webp"] },
};

export default function Page() {
  return (
    <>
      <PageHead photo="/images/photos/site-walk.webp" title="Blog" intro="Articles on racking, shelving and planning your storage." />
      <section className={styles.section}>
        <div className={blog.wrap}>
          <BlogChips />
          <PostList posts={posts} />
        </div>
      </section>
    </>
  );
}
