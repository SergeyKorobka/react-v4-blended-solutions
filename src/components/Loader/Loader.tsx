import styles from "./Loader.module.css";

export function Loader() {
  return (
    <div className={styles.backdrop}>
      <p className={styles.text}>Loading posts, please wait...</p>
    </div>
  );
}
