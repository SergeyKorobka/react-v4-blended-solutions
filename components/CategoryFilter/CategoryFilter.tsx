"use client";

import { useId } from "react";
import { parseAsString, useQueryState } from "nuqs";
import type { Category } from "@/types/post";
import styles from "./CategoryFilter.module.css";

type CategoryFilterProps = {
  categories: Category[];
};

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const id = useId();
  const [category, setCategory] = useQueryState(
    "category",
    parseAsString.withDefault("").withOptions({ shallow: false }),
  );
  const [, setPage] = useQueryState(
    "page",
    parseAsString.withOptions({ shallow: false }),
  );

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(event.target.value);
    setPage(null);
  };

  return (
    <div className={`field ${styles.filter}`}>
      <label className="label" htmlFor={id}>
        Category
      </label>
      <select
        className="input"
        id={id}
        value={category}
        onChange={handleChange}
      >
        <option value="">All categories</option>
        {categories.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
    </div>
  );
}
