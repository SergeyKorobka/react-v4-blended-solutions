import type { Rate } from "@/types/currency";
import styles from "./RatesList.module.css";

type RatesListProps = {
  rates: Rate[];
};

export function RatesList({ rates }: RatesListProps) {
  return (
    <ul className={styles.list}>
      {rates.map(({ code, value }) => (
        <li className={styles.item} key={code}>
          <p className={styles.text}>
            1 {code} = {value}
          </p>
        </li>
      ))}
    </ul>
  );
}
