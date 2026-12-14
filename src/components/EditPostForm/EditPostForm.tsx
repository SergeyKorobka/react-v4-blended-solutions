import { useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { updatePost } from "@/services/posts";
import type { Post } from "@/types/post";
import styles from "./EditPostForm.module.css";

const editPostSchema = z.object({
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

type EditPostFormValues = z.infer<typeof editPostSchema>;

type EditPostFormProps = {
  post: Post;
  onUpdated: (post: Post) => void;
  onCancel: () => void;
};

export function EditPostForm({ post, onUpdated, onCancel }: EditPostFormProps) {
  "use no memo";

  const fieldId = useId();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(editPostSchema),
    mode: "onTouched",
    defaultValues: {
      title: post.title,
      body: post.body,
      category: post.category,
    },
  });

  const handleFormSubmit = async (values: EditPostFormValues) => {
    try {
      const updatedPost = await updatePost(post.id, values);
      onUpdated(updatedPost);
      toast.success("Post updated successfully!");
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
      <h2 className={styles.heading}>Edit post</h2>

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

      <div className={styles.buttons}>
        <button className={styles.button} type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save"}
        </button>
        <button
          className={styles.cancelButton}
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
