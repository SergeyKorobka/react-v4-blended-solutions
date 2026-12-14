"use client";

import { useId } from "react";
import { useCurrency } from "@/components/CurrencyProvider/CurrencyProvider";
import symbols from "./symbols.json";
import styles from "./SelectRates.module.css";

export function SelectRates() {
  const id = useId();
  const { baseCurrency, setBaseCurrency } = useCurrency();

  if (!baseCurrency) {
    return null;
  }

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setBaseCurrency(event.target.value);
  };

  return (
    <div className={styles.box}>
      <label className={styles.text} htmlFor={id}>
        Your base currency:
      </label>
      <select
        className={styles.select}
        id={id}
        value={baseCurrency}
        onChange={handleChange}
      >
        {symbols.map(({ label, value }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
