import PostCard from "./PostCard";

export default function PostList({
  user,
  posts,
  connections,
  savedPosts,
  onConnect,
  onCancel,
  onSave,
  placeholder = "No posts to show.",
}) {
  if (posts.length === 0) return <p className="empty">{placeholder}</p>;

  return (
    <section className="grid">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          isConnected={connections.includes(post.id)}
          isSaved={savedPosts.includes(post.id)}
          isOwner={post.ownerEmail === user.email}
          onConnect={onConnect}
          onCancel={onCancel}
          onToggleSave={onSave}
        />
      ))}
    </section>
  );
}
