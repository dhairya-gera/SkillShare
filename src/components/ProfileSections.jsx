import { useAuth } from "../context/AuthContext";
import { useCampus } from "../context/CampusContext";
import PostList from "./PostList";

export function ProfileOverview() {
  const { user } = useAuth();
  const { posts, connections, savedPosts, credits } = useCampus();
  const count = posts.filter((post) => post.ownerId === user.id).length;
  const connectionCount = posts.filter((post) =>
    connections.includes(post.id),
  ).length;
  const savedCount = posts.filter((post) =>
    savedPosts.includes(post.id),
  ).length;

  return (
    <div className="overview">
      {[
        [count, "Posts created"],
        [connectionCount, "Connections made"],
        [savedCount, "Saved posts"],
        [credits, "Credits left"],
      ].map(([value, label]) => (
        <div className="overview-card" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function MyPosts() {
  const { user } = useAuth();
  const { posts } = useCampus();
  return (
    <PostList
      posts={posts.filter((post) => post.ownerId === user.id)}
      placeholder="You haven't posted anything yet."
    />
  );
}

export function Connections() {
  const { posts, connections } = useCampus();
  return (
    <PostList
      posts={posts.filter((post) => connections.includes(post.id))}
      placeholder="No connections yet."
    />
  );
}

export function SavedPosts() {
  const { posts, savedPosts } = useCampus();
  return (
    <PostList
      posts={posts.filter((post) => savedPosts.includes(post.id))}
      placeholder="Nothing saved yet."
    />
  );
}
