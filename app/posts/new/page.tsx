import { getCategories } from "@/services/categories";
import { PostForm } from "@/components/PostForm/PostForm";

export default async function NewPostPage() {
  const categories = await getCategories();

  return <PostForm title="New post" categories={categories} />;
}
