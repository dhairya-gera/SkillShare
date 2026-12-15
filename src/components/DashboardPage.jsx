import { useMemo, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import FilterBar from "./FilterBar";
import PostList from "./PostList";

import { useAuth } from "../context/AuthContext";
import { useCampus } from "../context/CampusContext";

export default function DashboardPage() {
  const { user } = useAuth();
  const { posts } = useCampus();
  const [filterCategory, setFilterCategory] = useLocalStorage(
    "skillshare-category",
    "All",
  );
  const [query, setQuery] = useState("");

  const [urgentOnly, setUrgentOnly] = useState(false);

  function clearFilters() {
    setQuery("");
    setFilterCategory("All");
    setUrgentOnly(false);
  }

  const searchText = query.trim().toLowerCase();

  const visiblePosts = useMemo(
    () =>
      posts.filter((post) => {
        const categoryMatches =
          filterCategory === "All" || post.category === filterCategory;
        const textMatches =
          post.text.toLowerCase().includes(searchText) ||
          post.name.toLowerCase().includes(searchText);
        const urgencyMatches = !urgentOnly || post.status === "Urgent";
        return categoryMatches && textMatches && urgencyMatches;
      }),
    [posts, filterCategory, searchText, urgentOnly],
  );

  return (
    <>
      <section className="banner">
        <h1>Welcome back, {user.name}!</h1>
        <p>Find study partners, share skills, or ask classmates for help.</p>
      </section>

      <section className="toolbar">
        <label className="visually-hidden" htmlFor="post-search">
          Search posts or names
        </label>
        <input
          id="post-search"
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

      <div className="post-filter-summary">
        <label>
          <input
            type="checkbox"
            checked={urgentOnly}
            onChange={(event) => setUrgentOnly(event.target.checked)}
          />
          Show urgent posts only
        </label>
        <span role="status">
          Showing {visiblePosts.length} of {posts.length} {posts.length === 1 ? "post" : "posts"}
        </span>
        <button type="button" className="btn-border" onClick={clearFilters}>
          Clear filters
        </button>
      </div>

      <PostList
        posts={visiblePosts}
        placeholder={
          posts.length
            ? "No posts match your search or filters."
            : "No campus posts yet."
        }
      />
    </>
  );
}
