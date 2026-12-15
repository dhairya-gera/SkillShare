import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import posts from "./api/posts.js";

function addPostsRoute(server) {
  server.middlewares.use((request, response, next) => {
    const path = request.url?.split("?")[0];

    if (path === "/api/posts" || path === "/api/posts/") {
      posts(request, response);
      return;
    }

    next();
  });
}

export default defineConfig({
  test: { environment: "jsdom" },
  plugins: [
    react(),
    {
      name: "skillshare-posts",
      configureServer: addPostsRoute,
      configurePreviewServer: addPostsRoute,
    },
  ],
});
