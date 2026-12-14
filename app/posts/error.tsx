"use client";

import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

type PostsErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function PostsError({ retry }: PostsErrorProps) {
  return (
    <MessagePanel
      title="Something went wrong"
      text="We could not load the posts. Is json-server running?"
      role="alert"
    >
      <button className="button buttonSecondary" type="button" onClick={retry}>
        Try again
      </button>
    </MessagePanel>
  );
}
