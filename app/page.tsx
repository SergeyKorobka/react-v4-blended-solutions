import Link from "next/link";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <section className={styles.hero}>
      <p className={styles.caption}>Blended lesson 4</p>
      <h1>Posts on Next.js</h1>
      <p className={styles.text}>
        Search posts, filter them by category, create, edit and delete them.
      </p>
      <Link className="button buttonPrimary" href="/posts">
        View posts
      </Link>
    </section>
  );
}
