import { initialPosts } from "../src/data/initialPosts.js";

export default function posts(request, response) {
  response.setHeader("Content-Type", "application/json; charset=utf-8");

  if (request.method !== "GET") {
    response.statusCode = 405;
    response.setHeader("Allow", "GET");
    response.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  response.statusCode = 200;
  response.end(JSON.stringify(initialPosts));
}

