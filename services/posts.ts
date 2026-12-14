import type { Post, PostPayload, PostsQuery } from "@/types/post";

export async function getPosts(query: PostsQuery) {
  const searchParams = new URLSearchParams();

  if (query.search) {
    searchParams.set("title:contains", query.search);
  }

  if (query.category) {
    searchParams.set("category", query.category);
  }

  const res = await fetch(`${process.env.API_URL}/posts?${searchParams}`);

  if (!res.ok) {
    throw new Error("Failed to load posts");
  }

  const posts: Post[] = await res.json();
  return posts;
}

export async function getPostById(id: string) {
  const res = await fetch(`${process.env.API_URL}/posts/${id}`);

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Failed to load the post");
  }

  const post: Post = await res.json();
  return post;
}

export async function createPost(payload: PostPayload) {
  const res = await fetch(`${process.env.API_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Could not create the post. Try again.");
  }
}

export async function updatePost(id: string, payload: PostPayload) {
  const res = await fetch(`${process.env.API_URL}/posts/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Could not update the post. Try again.");
  }
}

export async function deletePost(id: string) {
  const res = await fetch(`${process.env.API_URL}/posts/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Could not delete the post. Try again.");
  }
}
