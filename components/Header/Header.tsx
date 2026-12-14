import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeftRight } from "lucide-react";
import { NavLink } from "@/components/NavLink/NavLink";
import { SelectRates } from "@/components/SelectRates/SelectRates";
import styles from "./Header.module.css";

export function Header() {
  const navFallback = (
    <nav className={styles.nav} aria-label="Main">
      <span className={styles.navFallback}>Home</span>
      <span className={styles.navFallback}>Rates</span>
    </nav>
  );

  return (
    <header className={styles.header}>
      <div className={styles.wrapper}>
        <Link href="/" className={styles.logo} aria-label="Home">
          <ArrowLeftRight size={40} aria-hidden />
        </Link>
        <Suspense fallback={navFallback}>
          <nav className={styles.nav} aria-label="Main">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/rates">Rates</NavLink>
          </nav>
        </Suspense>
      </div>

      <SelectRates />
    </header>
  );
}
