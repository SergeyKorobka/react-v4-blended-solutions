import Link from "next/link";
import type { Post } from "@/types/post";
import styles from "./PostList.module.css";

type PostListProps = {
  posts: Post[];
};

export function PostList({ posts }: PostListProps) {
  return (
    <ul className={styles.list}>
      {posts.map((post) => (
        <li key={post.id}>
          <Link className={styles.link} href={`/posts/${post.id}`}>
            <span className={styles.category}>{post.category}</span>
            <h2 className={styles.title}>{post.title}</h2>
            <p className={styles.body}>{post.body}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
