import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPostById } from "@/services/posts";
import { PostDetails } from "@/components/PostDetails/PostDetails";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

export default function PostPage({ params }: PageProps<"/posts/[id]">) {
  return (
    <Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
      <PostContent params={params} />
    </Suspense>
  );
}

type PostContentProps = Pick<PageProps<"/posts/[id]">, "params">;

async function PostContent({ params }: PostContentProps) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  return <PostDetails post={post} />;
}
