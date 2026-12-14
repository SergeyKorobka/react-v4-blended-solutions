import type {
  Post,
  PostPayload,
  PostsQuery,
  PostsResponse,
} from "@/types/post";

const PER_PAGE = 4;

export async function getPosts(query: PostsQuery) {
  const searchParams = new URLSearchParams();

  if (query.search) {
    searchParams.set("title:contains", query.search);
  }

  if (query.category) {
    searchParams.set("category", query.category);
  }

  // json-server віддає сторінку, якщо є _page і _per_page.
  // Номер, який не є цілим додатним числом, замінюємо першою сторінкою.
  const requestedPage = Number(query.page);
  const pageNumber =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  searchParams.set("_page", String(pageNumber));
  searchParams.set("_per_page", String(PER_PAGE));

  const res = await fetch(`${process.env.API_URL}/posts?${searchParams}`);

  if (!res.ok) {
    throw new Error("Failed to load posts");
  }

  const data: PostsResponse = await res.json();

  // Номер сторінки, яку віддав json-server: якщо запитаний номер більший
  // за кількість сторінок, він віддає останню.
  return {
    posts: data.data,
    page: data.next ? data.next - 1 : data.last,
    totalPages: data.pages,
  };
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
