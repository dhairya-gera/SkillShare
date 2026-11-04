import { useState } from "react";
import FilterBar from "./FilterBar";
import PostList from "./PostList";

export default function DashboardPage({
  user,
  posts,
  connections,
  savedPosts,
  onConnect,
  onCancel,
  onSave,
}) {
  const [filterCategory, setFilterCategory] = useState("All");
  const [query, setQuery] = useState("");

  function filterPosts(post) {
    const categoryMatches =
      filterCategory === "All" || post.category === filterCategory;

    const searchText = query.trim().toLowerCase();

    const textMatches =
      post.text.toLowerCase().includes(searchText) ||
      post.name.toLowerCase().includes(searchText);

    return categoryMatches && textMatches;
  }

  const visiblePosts = posts.filter(filterPosts);

  return (
    <>
      <section className="banner">
        <h1>Welcome back, {user.name}!</h1>
        <p>Find study partners, share skills, or ask classmates for help.</p>
      </section>

      <section className="toolbar">
        <input
          className="search"
          type="search"
          placeholder="Search posts or names..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </section>

      <FilterBar
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
      />

      <PostList
        user={user}
        posts={visiblePosts}
        connections={connections}
        savedPosts={savedPosts}
        onConnect={onConnect}
        onCancel={onCancel}
        onSave={onSave}
        placeholder="No posts match your search or filters."
      />
    </>
  );
}
