"use client";

import { Heading } from "@/components/Heading/Heading";
import styles from "./error.module.css";

type RatesErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function RatesError({ retry }: RatesErrorProps) {
  return (
    <div className={styles.wrapper}>
      <Heading
        error
        title="Something went wrong...😐 We cannot show current rates!"
      />
      <button className={styles.button} type="button" onClick={retry}>
        Try again
      </button>
    </div>
  );
}
