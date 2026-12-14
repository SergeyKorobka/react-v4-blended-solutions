import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { Post } from "@/types/post";
import styles from "./PostDetails.module.css";

type PostDetailsProps = {
  post: Post;
};

export function PostDetails({ post }: PostDetailsProps) {
  return (
    <div className={styles.wrapper}>
      <Link href="/posts" className={styles.backLink}>
        <ChevronLeft size={18} aria-hidden />
        All posts
      </Link>
      <article className={styles.card}>
        <span className={styles.category}>{post.category}</span>
        <h1>{post.title}</h1>
        <p className={styles.body}>{post.body}</p>
      </article>
    </div>
  );
}
