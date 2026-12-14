import { z } from "zod";

export const postFormSchema = z.object({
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

export type PostFormValues = z.infer<typeof postFormSchema>;
