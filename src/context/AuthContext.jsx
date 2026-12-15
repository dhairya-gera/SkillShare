import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createUser,
  readCampus,
  readSession,
  saveSession,
  updateCampus,
  watchCampus,
} from "../data/campus";

const AuthContext = createContext(null);

function publicUser(account) {
  if (!account) return null;
  return { id: account.id, name: account.name, email: account.email };
}

function readUser() {
  const email = readSession();
  return publicUser(
    readCampus()?.users.find((account) => account.email === email),
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);

  useEffect(() => {
    saveSession(readSession());
    return watchCampus(() => {
      const nextUser = readUser();
      setUser((current) => (current?.id === nextUser?.id ? current : nextUser));
    });
  }, []);

  const handleSignup = useCallback(
    (name, email, password) =>
      updateCampus((data) => {
        if (data.users.some((account) => account.email === email)) {
          return {
            ok: false,
            error: "An account with this email already exists. Please log in.",
          };
        }
        data.users.push(createUser(name, email, password));
        return { ok: true };
      }),
    [],
  );

  const handleLogin = useCallback((email, password) => {
    const account = readCampus()?.users.find(
      (person) => person.email === email,
    );
    if (!account) {
      return {
        ok: false,
        error: "No account found for this email. Please sign up first.",
      };
    }
    if (account.password !== password)
      return { ok: false, error: "Incorrect password." };

    saveSession(email);
    setUser(publicUser(account));
    return { ok: true };
  }, []);

  const handleLogout = useCallback(() => {
    saveSession("");
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, handleLogin, handleSignup, handleLogout }),
    [user, handleLogin, handleSignup, handleLogout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- Keep the hook beside its provider.
export function useAuth() {
  return useContext(AuthContext);
}
