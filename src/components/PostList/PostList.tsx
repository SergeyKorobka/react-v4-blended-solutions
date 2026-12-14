import { Pencil, Trash2 } from "lucide-react";
import type { Post } from "@/types/post";
import styles from "./PostList.module.css";

type PostListProps = {
  posts: Post[];
  onEdit: (post: Post) => void;
  onDelete: (post: Post) => void;
};

export function PostList({ posts, onEdit, onDelete }: PostListProps) {
  return (
    <ul className={styles.list}>
      {posts.map((post) => (
        <li key={post.id} className={styles.item}>
          <div className={styles.header}>
            <span className={styles.category}>{post.category}</span>
            <div className={styles.actions}>
              <button
                className={styles.iconButton}
                type="button"
                aria-label="Edit post"
                onClick={() => onEdit(post)}
              >
                <Pencil size={18} />
              </button>
              <button
                className={styles.iconButton}
                type="button"
                aria-label="Delete post"
                onClick={() => onDelete(post)}
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
          <h3 className={styles.title}>{post.title}</h3>
          <p className={styles.body}>{post.body}</p>
        </li>
      ))}
    </ul>
  );
}
