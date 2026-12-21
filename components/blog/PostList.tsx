"use client";

import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import type { Post } from "../../content/blog";
import { PostCard } from "./PostCard";
import styles from "./blog.module.css";

const PAGE = 9;

/* Every article is in the page's HTML, so search engines read them all; the button only reveals more to the eye. */
export function PostList({ posts }: { posts: Post[] }) {
  const [shown, setShown] = useState(PAGE);
  return (
    <>
      <ul className={styles.cards}>
        {posts.map((post, i) => (
          <PostCard key={post.slug} post={post} hidden={i >= shown} />
        ))}
      </ul>
      {shown < posts.length && (
        <div className={styles.more}>
          <Button label="Show more articles" variant="primary" size="lg" onClick={() => setShown((n) => n + PAGE)} />
        </div>
      )}
    </>
  );
}
