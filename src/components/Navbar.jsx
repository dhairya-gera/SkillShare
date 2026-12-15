import { Link, NavLink, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

import { useAuth } from "../context/AuthContext";
import { useCampus } from "../context/CampusContext";

export default function Navbar({ onOpenModal }) {
  const { credits } = useCampus();
  const { handleLogout } = useAuth();
  const navigate = useNavigate();

  function logout() {
    handleLogout();
    navigate("/login");
  }

  return (
    <header className="nav">
      <div className="nav-left">
        <Link to="/" className="logo-box">
          <img
            src="/skill-share-logo.png"
            alt="Skill Share logo"
            className="nav-logo"
          />
        </Link>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Profile
          </NavLink>

          <NavLink
            to="/how-it-works"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            How it works
          </NavLink>

          <NavLink
            to="/credits"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Credits
          </NavLink>
        </nav>
      </div>

      <div className="nav-btns">
        <ThemeToggle />

        <span className="badge">💰 {credits} Credits</span>

        <button className="btn-border" onClick={onOpenModal}>
          + Post a Request
        </button>

        <button className="btn-red" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}
