import Link from "next/link";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

export default function PostNotFound() {
  return (
    <MessagePanel
      title="Post not found"
      text="It may have been deleted, or the link is wrong."
    >
      <Link className="button buttonSecondary" href="/posts">
        Back to posts
      </Link>
    </MessagePanel>
  );
}
