import PostCard from "./PostCard";

import { useCampus } from "../context/CampusContext";

export default function PostList({ posts, placeholder = "No posts to show." }) {
  const { connections, savedPosts, onConnect, onCancel, handleSave } =
    useCampus();
  if (posts.length === 0) return <p className="empty">{placeholder}</p>;

  return (
    <section className="grid">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          isConnected={connections.includes(post.id)}
          isSaved={savedPosts.includes(post.id)}
          onConnect={onConnect}
          onCancel={onCancel}
          onToggleSave={handleSave}
        />
      ))}
    </section>
  );
}
