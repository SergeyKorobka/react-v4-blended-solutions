"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deletePostAction } from "@/actions/posts";

type DeleteButtonProps = {
  postId: string;
};

export function DeleteButton({ postId }: DeleteButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleClick = async () => {
    setIsDeleting(true);
    await deletePostAction(postId);
  };

  return (
    <button
      className="button buttonDanger"
      type="button"
      disabled={isDeleting}
      onClick={handleClick}
    >
      <Trash2 size={18} aria-hidden />
      {isDeleting ? "Deleting…" : "Delete"}
    </button>
  );
}
