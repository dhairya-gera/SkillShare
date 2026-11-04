import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

const emptySignup = { name: "", email: "", password: "", confirm: "" };

const EMAIL_PATTERN = /^[a-z0-9_%+-]+(?:\.[a-z0-9_%+-]+)*@mail\.edu\.in$/;
const NAME_PATTERN = /^[A-Za-z][A-Za-z .'-]{2,39}$/;
const PASSWORD_PATTERN = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

function EyeIcon({ visible }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      {visible ? (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="m3 3 18 18" />
          <path d="M10.6 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a18.7 18.7 0 0 1-3.1 3.9M6.2 6.2C3.5 8.2 2 12 2 12s3.5 7 10 7c1.4 0 2.7-.3 3.8-.8" />
        </>
      )}
    </svg>
  );
}

function validateLogin(values) {
  const errors = {};
  const email = values.email.trim().toLowerCase();

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Use a valid college email like name@mail.edu.in.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}

function validateSignup(values) {
  const errors = validateLogin(values);
  const name = values.name.trim();

  if (!name) {
    errors.name = "Full name is required.";
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = "Use 3-40 letters only (spaces, . ' - allowed).";
  }

  if (values.password && !errors.password && !PASSWORD_PATTERN.test(values.password)) {
    errors.password = "Password needs at least one letter and one number.";
  }

  if (values.confirm !== values.password) {
    errors.confirm = "Passwords do not match.";
  }

  return errors;
}

export default function LoginPage({ onLogin, onSignup }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [values, setValues] = useState(emptySignup);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function switchTab(showLogin) {
    setIsLogin(showLogin);
    setErrors({});
  }

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = isLogin ? validateLogin(values) : validateSignup(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!isLogin) {
      const result = onSignup(
        values.name.trim(),
        values.email.trim().toLowerCase(),
        values.password,
      );
      if (!result.ok) {
        setErrors({ form: result.error });
        return;
      }
      alert("Account created successfully! Please log in.");
      setIsLogin(true);
      setValues({ ...emptySignup, email: values.email });
      return;
    }

    const email = values.email.trim().toLowerCase();
    const result = onLogin(email, values.password);
    if (!result.ok) {
      setErrors({ form: result.error });
      return;
    }
    navigate("/");
  }

  return (
    <div className="app login-page">
      <div className="login-content">
        <div className="box">
          <img src="/skill-share-logo.png" alt="Skill Share logo" className="big-logo" />
          <p className="subtext">Connect, Learn, and Grow together.</p>
          <div className="tabs">
            <button
              className={`tab ${isLogin ? "active" : ""}`}
              onClick={() => switchTab(true)}
            >
              Log In
            </button>
            <button
              className={`tab ${!isLogin ? "active" : ""}`}
              onClick={() => switchTab(false)}
            >
              Sign Up
            </button>
          </div>
          {errors.form && <p className="error">{errors.form}</p>}
          <form onSubmit={handleSubmit} className="form" noValidate>
            {!isLogin && (
              <div className="input-box">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                />
                {errors.name && <p className="error">{errors.name}</p>}
              </div>
            )}
            <div className="input-box">
              <label htmlFor="email">College Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                placeholder="student@mail.edu.in"
              />
              {errors.email && <p className="error">{errors.email}</p>}
            </div>
            <div className="input-box">
              <label htmlFor="password">Password</label>
              <div className="password-input">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={values.password}
                  onChange={handleChange}
                  placeholder="Min. 6 characters"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>
              {errors.password && <p className="error">{errors.password}</p>}
            </div>
            {!isLogin && (
              <div className="input-box">
                <label htmlFor="confirm">Confirm Password</label>
                <div className="password-input">
                  <input
                    id="confirm"
                    name="confirm"
                    type={showConfirmPassword ? "text" : "password"}
                    value={values.confirm}
                    onChange={handleChange}
                    placeholder="Enter your password again"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword((visible) => !visible)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirmed password"
                        : "Show confirmed password"
                    }
                    title={
                      showConfirmPassword
                        ? "Hide confirmed password"
                        : "Show confirmed password"
                    }
                  >
                    <EyeIcon visible={showConfirmPassword} />
                  </button>
                </div>
                {errors.confirm && <p className="error">{errors.confirm}</p>}
              </div>
            )}
            <button type="submit" className="btn">
              {isLogin ? "Access Dashboard" : "Create Account"}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}