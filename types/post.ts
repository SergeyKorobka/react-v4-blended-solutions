export type Category = {
  id: string;
  name: string;
};

export type Post = {
  id: string;
  title: string;
  body: string;
  category: string;
};

export type PostPayload = Omit<Post, "id">;

export type PostsQuery = {
  search?: string;
  category?: string;
  page?: string;
};

export type PostsResponse = {
  data: Post[];
  next: number | null;
  last: number;
  pages: number;
};
