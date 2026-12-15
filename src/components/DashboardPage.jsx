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

  const searchText = query.trim().toLowerCase();

  const visiblePosts = useMemo(
    () =>
      posts.filter((post) => {
        const categoryMatches =
          filterCategory === "All" || post.category === filterCategory;
        const textMatches =
          post.text.toLowerCase().includes(searchText) ||
          post.name.toLowerCase().includes(searchText);
        return categoryMatches && textMatches;
      }),
    [posts, filterCategory, searchText],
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
