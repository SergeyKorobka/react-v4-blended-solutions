"use client";

import { parseAsString, useQueryState } from "nuqs";
import styles from "./Filter.module.css";

export function Filter() {
  const [filter, setFilter] = useQueryState(
    "filter",
    parseAsString.withDefault(""),
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(event.target.value);
  };

  return (
    <input
      className={styles.input}
      type="text"
      placeholder="What currency are you looking for?🧐"
      aria-label="Filter currencies"
      value={filter}
      onChange={handleChange}
    />
  );
}
