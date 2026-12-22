import { slugify, type Block } from "../../content/blog";
import styles from "./blog.module.css";

/* Draws the article's blocks as plain, well-formed HTML: paragraphs, H2/H3 headings and lists. */
export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className={styles.body}>
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i} id={slugify(b.text)}>{b.text}</h2>;
        if (b.type === "h3") return <h3 key={i}>{b.text}</h3>;
        if (b.type === "list") return <ul key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ul>;
        return <p key={i}>{b.text}</p>;
      })}
    </div>
  );
}
