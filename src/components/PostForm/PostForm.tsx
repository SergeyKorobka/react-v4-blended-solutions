import { useEffect, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { createPost } from "@/services/posts";
import type { Post } from "@/types/post";
import styles from "./PostForm.module.css";

const postSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, { error: "At least 3 characters" })
    .max(50, { error: "Up to 50 characters" }),
  body: z
    .string()
    .trim()
    .min(1, { error: "Enter the post text" })
    .max(500, { error: "Up to 500 characters" }),
  category: z.string().min(1, { error: "Select a category" }),
});

type PostFormValues = z.infer<typeof postSchema>;

type PostFormProps = {
  onCreated: (post: Post) => void;
};

export function PostForm({ onCreated }: PostFormProps) {
  "use no memo";

  const fieldId = useId();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(postSchema),
    mode: "onTouched",
    defaultValues: {
      title: "",
      body: "",
      category: "",
    },
  });

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  const handleFormSubmit = async (values: PostFormValues) => {
    try {
      const post = await createPost(values);
      onCreated(post);
      toast.success("Post created successfully!");
    } catch (error) {
      setError("root", {
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Try again.",
      });
    }
  };

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
    >
      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-title`}>
          Title
        </label>
        <input
          className={styles.input}
          type="text"
          id={`${fieldId}-title`}
          {...register("title")}
        />
        {errors.title && <p className={styles.error}>{errors.title.message}</p>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-body`}>
          Content
        </label>
        <textarea
          className={styles.textarea}
          id={`${fieldId}-body`}
          {...register("body")}
        />
        {errors.body && <p className={styles.error}>{errors.body.message}</p>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-category`}>
          Category
        </label>
        <select
          className={styles.input}
          id={`${fieldId}-category`}
          {...register("category")}
        >
          <option value="">Select a category</option>
          <option value="news">News</option>
          <option value="tutorial">Tutorial</option>
          <option value="opinion">Opinion</option>
        </select>
        {errors.category && (
          <p className={styles.error}>{errors.category.message}</p>
        )}
      </div>

      {errors.root && <p className={styles.formError}>{errors.root.message}</p>}

      <button className={styles.button} type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create post"}
      </button>
    </form>
  );
}
