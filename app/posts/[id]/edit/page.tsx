import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPostById } from "@/services/posts";
import { getCategories } from "@/services/categories";
import { PostForm } from "@/components/PostForm/PostForm";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

export default function EditPostPage({
  params,
}: PageProps<"/posts/[id]/edit">) {
  return (
    <Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
      <EditPostContent params={params} />
    </Suspense>
  );
}

type EditPostContentProps = Pick<PageProps<"/posts/[id]/edit">, "params">;

async function EditPostContent({ params }: EditPostContentProps) {
  const { id } = await params;
  const [post, categories] = await Promise.all([
    getPostById(id),
    getCategories(),
  ]);

  if (!post) {
    notFound();
  }

  return <PostForm title="Edit post" categories={categories} post={post} />;
}
