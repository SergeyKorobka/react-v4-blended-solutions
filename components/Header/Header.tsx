import { Suspense } from "react";
import Link from "next/link";
import { Newspaper } from "lucide-react";
import { NavLink } from "@/components/NavLink/NavLink";
import styles from "./Header.module.css";

export function Header() {
  const navFallback = (
    <nav className={styles.nav} aria-label="Main">
      <span className={styles.navFallback}>Home</span>
      <span className={styles.navFallback}>Posts</span>
    </nav>
  );

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <Newspaper size={20} aria-hidden />
          </span>
          Posts
        </Link>
        <Suspense fallback={navFallback}>
          <nav className={styles.nav} aria-label="Main">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/posts">Posts</NavLink>
          </nav>
        </Suspense>
      </div>
    </header>
  );
}
