"use client";

import { useEffect, useId } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Category } from "@/types/post";
import { postFormSchema, type PostFormValues } from "@/schemas/posts";
import { createPostAction } from "@/actions/posts";
import styles from "./PostForm.module.css";

type PostFormProps = {
  title: string;
  categories: Category[];
};

export function PostForm({ title, categories }: PostFormProps) {
  const titleId = useId();
  const bodyId = useId();
  const categoryId = useId();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(postFormSchema),
    mode: "onTouched",
    defaultValues: {
      title: "",
      body: "",
      category: "",
    },
  });

  useEffect(() => {
    return () => reset();
  }, [reset]);

  const handleFormSubmit = async (values: PostFormValues) => {
    const result = await createPostAction(values);

    setError("root", { message: result.error });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(handleFormSubmit)}>
      <h1>{title}</h1>

      <div className="field">
        <label className="label" htmlFor={titleId}>
          Title
        </label>
        <input
          className="input"
          id={titleId}
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? `${titleId}-error` : undefined}
          {...register("title")}
        />
        {errors.title && (
          <p className="fieldError" id={`${titleId}-error`}>
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="field">
        <label className="label" htmlFor={bodyId}>
          Content
        </label>
        <textarea
          className={`input ${styles.textarea}`}
          id={bodyId}
          aria-invalid={!!errors.body}
          aria-describedby={errors.body ? `${bodyId}-error` : undefined}
          {...register("body")}
        />
        {errors.body && (
          <p className="fieldError" id={`${bodyId}-error`}>
            {errors.body.message}
          </p>
        )}
      </div>

      <div className="field">
        <label className="label" htmlFor={categoryId}>
          Category
        </label>
        <select
          className="input"
          id={categoryId}
          aria-invalid={!!errors.category}
          aria-describedby={errors.category ? `${categoryId}-error` : undefined}
          {...register("category")}
        >
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="fieldError" id={`${categoryId}-error`}>
            {errors.category.message}
          </p>
        )}
      </div>

      {errors.root && (
        <p className="formError" role="alert">
          {errors.root.message}
        </p>
      )}

      <div className={styles.actions}>
        <button
          className="button buttonPrimary"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving…" : "Save post"}
        </button>
        <Link className="button buttonGhost" href="/posts">
          Cancel
        </Link>
      </div>
    </form>
  );
}
