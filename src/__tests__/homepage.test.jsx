import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";
import App from "../App";
import { AuthProvider } from "../context/AuthContext";
import { CampusProvider } from "../context/CampusContext";
import { ThemeProvider } from "../context/ThemeContext";
import { ToastProvider } from "../context/ToastContext";

afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
});

function renderHomepage(extraPosts = []) {
  const user = {
    id: "aman",
    name: "Aman",
    email: "aman@mail.edu.in",
    credits: 200,
    savedPosts: [],
    transactions: [],
  };
  const classmatePost = {
    id: "priya-offer",
    ownerId: "priya",
    name: "Priya",
    branch: "BTech CSE",
    text: "I can help you learn CSS Grid.",
    category: "Programming / DSA",
    type: "Offering Help",
    status: "Flexible",
    participants: [],
  };
  localStorage.setItem("theme", "light");
  localStorage.setItem(
    "skillshare-campus",
    JSON.stringify({ users: [user], posts: [classmatePost, ...extraPosts] }),
  );
  sessionStorage.setItem("skillshare-session", user.email);

  render(
    <MemoryRouter>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>
            <CampusProvider>
              <App />
            </CampusProvider>
          </ToastProvider>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>,
  );

  return classmatePost;
}

it("shows your new post alongside other users' posts on the homepage", async () => {
  const classmatePost = renderHomepage();
  expect(screen.getByText(classmatePost.text)).toBeDefined();

  const description = "I need help with React forms.";
  fireEvent.click(screen.getByRole("button", { name: /post a request/i }));
  fireEvent.change(screen.getByLabelText("Description / Details"), {
    target: { value: description },
  });
  fireEvent.click(screen.getByRole("button", { name: "Publish Post" }));

  const ownPost = (await screen.findByText(description)).closest(".card");
  expect(
    within(ownPost).queryByRole("button", { name: /take help|offer help/i }),
  ).toBeNull();
  expect(screen.getByRole("button", { name: /take help/i })).toBeDefined();
});

it("filters urgent posts and clears urgency, category and search together", () => {
  const urgent = {
    id: "urgent-post",
    ownerId: "priya",
    name: "Priya",
    branch: "BTech CSE",
    text: "Need help with guitar chords.",
    category: "Music & Arts",
    type: "Seeking Help",
    status: "Urgent",
    participants: [],
  };
  const flexible = renderHomepage([urgent]);
  const checkbox = screen.getByLabelText("Show urgent posts only");
  fireEvent.click(checkbox);
  expect(screen.getByText(urgent.text)).toBeDefined();
  expect(screen.queryByText(flexible.text)).toBeNull();
  expect(screen.getByText("Showing 1 of 2 posts")).toBeDefined();

  const search = screen.getByRole("searchbox");
  fireEvent.change(search, { target: { value: "guitar" } });
  fireEvent.click(screen.getByRole("button", { name: "Programming / DSA" }));
  expect(screen.getByText("Showing 0 of 2 posts")).toBeDefined();

  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(checkbox.checked).toBe(false);
  expect(search.value).toBe("");
  expect(screen.getByText("Showing 2 of 2 posts")).toBeDefined();
  expect(screen.getByText(flexible.text)).toBeDefined();
  expect(screen.getByText(urgent.text)).toBeDefined();
});
