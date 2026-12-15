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

it("shows your new post alongside other users' posts on the homepage", async () => {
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
    JSON.stringify({ users: [user], posts: [classmatePost] }),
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
