import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import { useToggle } from "usehooks-ts";
import { Container } from "@/components/Container/Container";
import { EditPostForm } from "@/components/EditPostForm/EditPostForm";
import { Loader } from "@/components/Loader/Loader";
import { Modal } from "@/components/Modal/Modal";
import { PostForm } from "@/components/PostForm/PostForm";
import { PostList } from "@/components/PostList/PostList";
import { Section } from "@/components/Section/Section";
import { Text } from "@/components/Text/Text";
import { deletePost, fetchPosts } from "@/services/posts";
import type { Post } from "@/types/post";
import styles from "./App.module.css";

export function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isFormOpen, toggleForm] = useToggle(false);
  const [editedPost, setEditedPost] = useState<Post | null>(null);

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

  const openEditModal = (post: Post) => {
    setEditedPost(post);
  };

  const closeEditModal = () => {
    setEditedPost(null);
  };

  const replacePost = (updatedPost: Post) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === updatedPost.id ? updatedPost : post,
      ),
    );
    setEditedPost(null);
  };

  const removePost = async (post: Post) => {
    try {
      await deletePost(post.id);
      setPosts((prevPosts) => prevPosts.filter(({ id }) => id !== post.id));
      toast.success("Post deleted successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Try again.",
      );
    }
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
            <PostList
              posts={posts}
              onEdit={openEditModal}
              onDelete={removePost}
            />
          </div>
        )}

        {editedPost && (
          <Modal onClose={closeEditModal}>
            <EditPostForm
              post={editedPost}
              onUpdated={replacePost}
              onCancel={closeEditModal}
            />
          </Modal>
        )}

        <Toaster position="top-center" />
      </Container>
    </Section>
  );
}
