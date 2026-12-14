"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createPost } from "@/services/posts";
import { postFormSchema } from "@/schemas/posts";

export async function createPostAction(values: unknown) {
  const result = postFormSchema.safeParse(values);

  if (!result.success) {
    return { error: "Check the post fields and try again." };
  }

  try {
    await createPost(result.data);
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Something went wrong. Try again.",
    };
  }

  revalidatePath("/posts");
  redirect("/posts");
}
