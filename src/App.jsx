import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useMatch } from "react-router-dom";
import "./App.css";
import { useAuth } from "./context/AuthContext";
import { useCampus } from "./context/CampusContext";
import LoginPage from "./components/LoginPage";
import DashboardPage from "./components/DashboardPage";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/Footer";
const ProfilePage = lazy(() => import("./components/ProfilePage"));
const PostDetailPage = lazy(() => import("./components/PostDetailPage"));
const HowItWorksPage = lazy(() => import("./components/HowItWorksPage"));
const CreditsPage = lazy(() => import("./components/CreditsPage"));
const NotFoundPage = lazy(() => import("./components/NotFoundPage"));
const ProfileOverview = lazy(() =>
  import("./components/ProfileSections").then((page) => ({
    default: page.ProfileOverview,
  })),
);
const MyPosts = lazy(() =>
  import("./components/ProfileSections").then((page) => ({
    default: page.MyPosts,
  })),
);
const Connections = lazy(() =>
  import("./components/ProfileSections").then((page) => ({
    default: page.Connections,
  })),
);
const SavedPosts = lazy(() =>
  import("./components/ProfileSections").then((page) => ({
    default: page.SavedPosts,
  })),
);

export default function App() {
  const { user } = useAuth();
  const { ready, loadError, retryLoad } = useCampus();
  const isHowItWorks = useMatch("/how-it-works");

  if (!ready && !isHowItWorks) {
    return (
      <div className="app">
        <main className="main state-box">
          {loadError ? (
            <>
              <p role="alert">{loadError}</p>
              <button className="btn" onClick={retryLoad}>
                Try again
              </button>
            </>
          ) : (
            <p role="status">Loading campus posts…</p>
          )}
        </main>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <p className="state-box" role="status">
          Loading…
        </p>
      }
    >
      <Routes>
        {!user && (
          <Route
            path="/how-it-works"
            element={
              <div className="app dash">
                <main className="main">
                  <HowItWorksPage />
                </main>
                <Footer />
              </div>
            }
          />
        )}

        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <LoginPage />}
        />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route index element={<DashboardPage />} />
            <Route path="posts/:postId" element={<PostDetailPage />} />
            <Route path="how-it-works" element={<HowItWorksPage />} />
            <Route path="credits" element={<CreditsPage />} />
            <Route path="profile" element={<ProfilePage />}>
              <Route index element={<ProfileOverview />} />
              <Route path="my-posts" element={<MyPosts />} />
              <Route path="connections" element={<Connections />} />
              <Route path="saved" element={<SavedPosts />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
