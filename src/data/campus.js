import { STARTING_CREDITS } from "./credits.js";

const CAMPUS_KEY = "skillshare-campus";
const SESSION_KEY = "skillshare-session";
const CAMPUS_CHANGE = "skillshare-campus-change";

const DEMO_STUDENTS = [
  ["rahul", "Rahul S."],
  ["aman", "Aman V."],
  ["priya", "Priya K."],
  ["karan", "Karan M."],
  ["sneha", "Sneha T."],
  ["rohan", "Rohan D."],
  ["ritika", "Ritika W."],
  ["vikas", "Vikas P."],
];

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function readList(key, fallback = []) {
  const value = readJson(key, fallback);
  return Array.isArray(value) ? value : fallback;
}

function makeUser(id, name, email, password) {
  return {
    id,
    name,
    email,
    password,
    credits: STARTING_CREDITS,
    savedPosts: [],
    transactions: [],
  };
}

export function createUser(name, email, password) {
  return makeUser(crypto.randomUUID(), name, email, password);
}

function restoreUsers(demoUsers) {
  const accounts = readJson("accounts", {});
  const users = demoUsers.filter(
    (user) => !Object.hasOwn(accounts, user.email),
  );

  for (const [email, account] of Object.entries(accounts)) {
    if (typeof account?.password !== "string") continue;

    const demoUser = demoUsers.find((user) => user.email === email);
    users.push(
      makeUser(
        demoUser?.id ?? `legacy-${email}`,
        account.name || email.split("@")[0],
        email,
        account.password,
      ),
    );
  }

  for (const user of users) {
    const credits = readJson(`${user.email}_credits`, STARTING_CREDITS);
    if (Number.isFinite(credits) && credits >= 0) user.credits = credits;

    user.savedPosts = readList(`${user.email}_saved`);
    user.transactions = readList(`${user.email}_transactions`);
  }

  return users;
}

function migrateCampus(initialPosts) {
  const demoUsers = DEMO_STUDENTS.map(([username, name], index) =>
    makeUser(`demo-${index + 1}`, name, `${username}@mail.edu.in`, "Skill123"),
  );

  const users = restoreUsers(demoUsers);
  const oldConnections = users.map(({ id, name, email }) => ({
    participant: { userId: id, name },
    postIds: readList(`${email}_connections`),
  }));

  const posts = readList("posts", initialPosts).map((post) => {
    const owner = post.ownerEmail
      ? users.find((user) => user.email === post.ownerEmail)
      : demoUsers.find(
          (user) => user.id === (post.ownerId ?? `demo-${post.id}`),
        );

    return {
      ...post,
      ownerId: owner?.id ?? null,
      participants: oldConnections
        .filter(({ postIds }) => postIds.includes(post.id))
        .map(({ participant }) => participant),
    };
  });

  return { users, posts };
}

export function readCampus() {
  return readJson(CAMPUS_KEY, null);
}

function saveCampus(campus) {
  localStorage.setItem(CAMPUS_KEY, JSON.stringify(campus));
  window.dispatchEvent(new Event(CAMPUS_CHANGE));
}

function withCampusLock(action) {
  return navigator.locks
    ? navigator.locks.request(CAMPUS_KEY, action)
    : action();
}

export async function loadCampus(signal) {
  const existing = readCampus();
  if (existing) return existing;

  const response = await fetch("/api/posts", { signal });
  if (!response.ok) {
    throw new Error(`Could not load posts (HTTP ${response.status}).`);
  }

  const initialPosts = await response.json();
  if (!Array.isArray(initialPosts))
    throw new Error("Expected a list of posts.");

  return withCampusLock(() => {
    signal.throwIfAborted();

    // Check again in case another tab finished loading first.
    const saved = readCampus();
    if (saved) return saved;

    const campus = migrateCampus(initialPosts);
    saveCampus(campus);
    return campus;
  });
}

export function watchCampus(onChange) {
  function refresh() {
    onChange(readCampus());
  }

  function handleStorage(event) {
    if (event.key === CAMPUS_KEY || event.key === null) refresh();
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(CAMPUS_CHANGE, refresh);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CAMPUS_CHANGE, refresh);
  };
}

export async function updateCampus(change, onChange) {
  try {
    return await withCampusLock(() => {
      const campus = readCampus();
      if (!campus) {
        return {
          ok: false,
          error: "Campus data needs to load. Please try again.",
        };
      }

      const result = change(campus);
      if (!result.ok) return result;

      saveCampus(campus);
      onChange?.(campus);
      return result;
    });
  } catch (error) {
    console.error("Unable to save SkillShare data.", error);
    return {
      ok: false,
      error: "Could not save your changes. Please try again.",
    };
  }
}

export function readSession() {
  return (
    sessionStorage.getItem(SESSION_KEY) ?? localStorage.getItem("email") ?? ""
  );
}

export function saveSession(email) {
  sessionStorage.setItem(SESSION_KEY, email);
  localStorage.removeItem("email");
  localStorage.removeItem("name");
}
