import { LoaderCircle } from "lucide-react";
import styles from "./Loader.module.css";

export function Loader() {
  return (
    <div className={styles.backdrop} role="status" aria-label="Loading">
      <LoaderCircle className={styles.icon} size={64} aria-hidden />
    </div>
  );
}
