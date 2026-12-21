import Image from "next/image";
import Link from "next/link";
import { formatDate, type Post } from "../../content/blog";
import styles from "./blog.module.css";

export function PostCard({ post, hidden }: { post: Post; hidden?: boolean }) {
  return (
    <li className={styles.card} hidden={hidden}>
      <span className={styles.cardPhoto}>
        <Image src={post.cover} alt={post.coverAlt} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 380px" />
      </span>
      <span className={styles.meta}>
        <span className={styles.tag}>{post.category}</span>
        {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
      </span>
      <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
      <p>{post.summary}</p>
      <span className={styles.read} aria-hidden="true">Read the article</span>
    </li>
  );
}
