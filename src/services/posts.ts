import type { Post } from "@/types/post";

const apiUrl = import.meta.env.VITE_API_URL;

type ErrorResponse = {
  message?: string;
};

export async function fetchPosts(): Promise<Post[]> {
  const res = await fetch(`${apiUrl}/posts`);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const data: Post[] = await res.json();
  return data;
}

export async function createPost(post: Omit<Post, "id">): Promise<Post> {
  const res = await fetch(`${apiUrl}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  }).catch(() => {
    throw new Error("No connection to the server. Try again.");
  });

  if (!res.ok) {
    const errorData: ErrorResponse = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message ?? "Could not create the post. Try again.",
    );
  }

  const data: Post = await res.json();
  return data;
}

export async function updatePost(
  id: string,
  post: Omit<Post, "id">,
): Promise<Post> {
  const res = await fetch(`${apiUrl}/posts/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  }).catch(() => {
    throw new Error("No connection to the server. Try again.");
  });

  if (!res.ok) {
    const errorData: ErrorResponse = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message ?? "Could not update the post. Try again.",
    );
  }

  const data: Post = await res.json();
  return data;
}

export async function deletePost(id: string): Promise<Post> {
  const res = await fetch(`${apiUrl}/posts/${id}`, {
    method: "DELETE",
  }).catch(() => {
    throw new Error("No connection to the server. Try again.");
  });

  if (!res.ok) {
    const errorData: ErrorResponse = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message ?? "Could not delete the post. Try again.",
    );
  }

  const data: Post = await res.json();
  return data;
}
