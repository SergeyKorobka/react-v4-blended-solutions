import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { useToggle } from "usehooks-ts";
import { Container } from "@/components/Container/Container";
import { Loader } from "@/components/Loader/Loader";
import { PostForm } from "@/components/PostForm/PostForm";
import { PostList } from "@/components/PostList/PostList";
import { Section } from "@/components/Section/Section";
import { Text } from "@/components/Text/Text";
import { fetchPosts } from "@/services/posts";
import type { Post } from "@/types/post";
import styles from "./App.module.css";

export function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isFormOpen, toggleForm] = useToggle(false);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchPosts();
        setPosts(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadPosts();
  }, []);

  const addPost = (post: Post) => {
    setPosts((prevPosts) => [post, ...prevPosts]);
  };

  return (
    <Section>
      <Container>
        <div className={styles.header}>
          <h1 className={styles.title}>Posts</h1>
          <button className={styles.button} type="button" onClick={toggleForm}>
            {isFormOpen ? "Hide form" : "New post"}
          </button>
        </div>

        {isFormOpen && <PostForm onCreated={addPost} />}

        {isLoading && <Loader />}

        {isError && (
          <Text textAlign="center">
            Could not load posts. Is json-server running?
          </Text>
        )}

        {posts.length > 0 && (
          <div className={styles.posts}>
            <PostList posts={posts} />
          </div>
        )}

        <Toaster position="top-center" />
      </Container>
    </Section>
  );
}
