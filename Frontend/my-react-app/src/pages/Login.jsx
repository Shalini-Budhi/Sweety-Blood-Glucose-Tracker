
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  // Form state
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // UI state
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  }

  // Toggle password visibility
  function togglePassword() {
    setShowPassword((prev) => !prev);
  }

  // Handle login
  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.email.trim() || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await login({
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      navigate("/");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Forgot password
  function handleForgotPassword(e) {
    e.preventDefault();

    setError("Password reset is not available yet.");
  }

  return (
    <AuthShell mode="login">

      <section className="auth-card">
        <h2>Login to Sweety</h2>

        <p className="muted">
          Welcome back! Please login to your account.
        </p>

        <form onSubmit={handleSubmit}>

          <label className="auth-input">
            <span>✉</span>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label className="auth-input">
            <span>♙</span>

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="eye"
              onClick={togglePassword}
            >
              {showPassword ? "Hide" : "◉"}
            </button>
          </label>

          <div className="auth-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot" onClick={handleForgotPassword}>
              Forgot Password?
            </a>
          </div>

          {error && (
            <p className="form-error">{error}</p>
          )}

          <button
            type="submit"
            className="primary-btn full"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="or">
          <span />
          or
          <span />
        </div>

        <p className="auth-footer">
          Don't have an account?
          <Link to="/signup"> Sign Up</Link>
        </p>
      </section>

    </AuthShell>
  );
}


// Reusable Authentication Layout
function AuthShell({ children, mode }) {
  const isLogin = mode === "login";

  return (
    <div className="auth-page">

      <section className="auth-promo">

        <div className="brand auth-brand">
          <span className="brand-drop">♦</span>
          <span>Sweety</span>
        </div>

        <h1>
          {isLogin ? (
            <>
              Track Your
              <br />
              Blood Glucose
              <br />
              with <em>Ease</em>
            </>
          ) : (
            <>
              Take Control
              <br />
              of Your Health
            </>
          )}
        </h1>

        <p>
          {isLogin
            ? "Stay healthy, live better."
            : "Track your glucose levels easily."}
        </p>

        <div className="meter-art">
          <div className="meter-screen">
            <b>{isLogin ? "98" : "120"}</b>
            <small>mg/dl</small>
          </div>

          <div className="meter-buttons">
            <i />
            <i />
          </div>
        </div>

        <span className="art-leaf leaf-one">✿</span>
        <span className="art-leaf leaf-two">✿</span>

      </section>

      {children}

    </div>
  );
}
