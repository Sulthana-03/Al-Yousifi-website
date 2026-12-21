import Link from "next/link";
import { categories } from "../../content/blog";
import styles from "./blog.module.css";

/* "All" and one link for each category. */
export function BlogChips({ current }: { current?: string }) {
  return (
    <nav aria-label="Blog categories">
      <ul className={styles.chips}>
        <li><Link href="/blog" aria-current={current ? undefined : "page"}>All articles</Link></li>
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/blog/category/${c.slug}`} aria-current={current === c.slug ? "page" : undefined}>{c.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
