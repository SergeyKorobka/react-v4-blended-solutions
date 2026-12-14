import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getPosts } from "@/services/posts";
import { getCategories } from "@/services/categories";
import { getSearchParam } from "@/utils/getSearchParam";
import { PostList } from "@/components/PostList/PostList";
import { SearchBox } from "@/components/SearchBox/SearchBox";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { Pagination } from "@/components/Pagination/Pagination";
import styles from "./page.module.css";

export default function PostsPage({ searchParams }: PageProps<"/posts">) {
  return (
    <div className={styles.page}>
      <div className={styles.headingRow}>
        <h1>Posts</h1>
        <Link className="button buttonPrimary" href="/posts/new">
          <Plus size={18} aria-hidden />
          New post
        </Link>
      </div>
      <Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
        <PostsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

type PostsContentProps = Pick<PageProps<"/posts">, "searchParams">;

async function PostsContent({ searchParams }: PostsContentProps) {
  const query = await searchParams;
  const search = getSearchParam(query.search);
  const category = getSearchParam(query.category);
  const requestedPage = getSearchParam(query.page);
  const filters = { search, category };

  const [{ posts, page, totalPages }, categories] = await Promise.all([
    getPosts({ ...filters, page: requestedPage }),
    getCategories(),
  ]);

  return (
    <>
      <div className={styles.filters}>
        <SearchBox />
        <CategoryFilter categories={categories} />
      </div>
      {posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <MessagePanel
          title="No posts found"
          text="No posts for this search or category. Try another one, or create a post."
          role="status"
        >
          <Link className="button buttonPrimary" href="/posts/new">
            New post
          </Link>
        </MessagePanel>
      )}
      {posts.length > 0 && totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} filters={filters} />
      )}
    </>
  );
}
