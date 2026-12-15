import { cleanup, fireEvent, render, screen } from "@testing-library/react";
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

function renderWithStorage({ user, posts = [], initialEntries = ["/"] }) {
  localStorage.setItem("theme", "light");
  localStorage.setItem(
    "skillshare-campus",
    JSON.stringify({ users: [user], posts }),
  );
  sessionStorage.setItem("skillshare-session", user.email);

  return render(
    <MemoryRouter initialEntries={initialEntries}>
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
}

it("awards +10 credits when offering help on a classmate's request", async () => {
  const user = {
    id: "aman",
    name: "Aman",
    email: "aman@mail.edu.in",
    credits: 200,
    savedPosts: [],
    transactions: [],
  };
  const requestPost = {
    id: "rahul-request",
    ownerId: "rahul",
    name: "Rahul",
    branch: "BTech CSE",
    text: "Need help with Trees and Graphs before mid-terms.",
    category: "Programming / DSA",
    type: "Seeking Help",
    status: "Urgent",
    participants: [],
  };

  renderWithStorage({ user, posts: [requestPost] });

  expect(screen.getByText(/200 Credits/)).toBeDefined();

  fireEvent.click(screen.getByRole("button", { name: /offer help/i }));

  expect(await screen.findByText(/210 Credits/)).toBeDefined();
  expect(screen.getByRole("button", { name: "Help offered" })).toBeDefined();
  expect(screen.getByRole("button", { name: "Cancel" })).toBeDefined();
});

it("deducts credits and shows a receipt after a simulated UPI cash-out", async () => {
  const user = {
    id: "aman",
    name: "Aman",
    email: "aman@mail.edu.in",
    credits: 200,
    savedPosts: [],
    transactions: [],
  };

  renderWithStorage({ user, initialEntries: ["/credits"] });

  const amountInput = await screen.findByLabelText("Credits to cash out");
  fireEvent.change(amountInput, { target: { value: "50" } });
  fireEvent.change(screen.getByLabelText("UPI ID"), {
    target: { value: "aman@okaxis" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Cash out" }));

  expect(await screen.findByText(/Cash-out successful/i)).toBeDefined();
  expect(await screen.findByText(/150 Credits/)).toBeDefined();
  expect(screen.getByText(/Cash out to am\*\*\*\*@okaxis/)).toBeDefined();
});