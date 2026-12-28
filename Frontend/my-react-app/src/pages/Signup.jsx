
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { signupUser } from "../api/authApi";

export default function Signup() {
  const navigate = useNavigate();

  // Form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // UI state
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  }

  // Validate form
  function validateForm() {
    if (!form.name.trim()) {
      return "Please enter your full name.";
    }

    if (!form.email.trim()) {
      return "Please enter your email address.";
    }

    if (form.password.length < 8) {
      return "Password must contain at least 8 characters.";
    }

    return "";
  }

  // Handle signup
  async function handleSubmit(e) {
    e.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError("");

      await signupUser({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      navigate("/login", {
        state: { message: "Registration successful. Please login." },
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page signup-auth">

      <section className="auth-promo">
        <div className="brand auth-brand">
          <span className="brand-drop">♦</span>
          <span>Sweety</span>
        </div>

        <h1>
          Take Control
          <br />
          of Your Health
        </h1>

        <p>
          Track your glucose
          <br />
          levels easily.
        </p>

        <div className="meter-art">
          <div className="meter-screen">
            <b>120</b>
            <small>mg/dl</small>
          </div>

          <div className="meter-buttons">
            <i />
            <i />
          </div>
        </div>

        <span className="art-leaf leaf-one">✿</span>
        <span className="art-leaf leaf-two">♥</span>
      </section>

      <section className="auth-card signup-card">
        <h2>Create Your Account</h2>

        <p className="muted">Join Sweety today!</p>

        <form onSubmit={handleSubmit}>

          <label className="auth-input">
            <span>♙</span>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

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
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
            />
          </label>

          {error && (
            <p className="form-error">{error}</p>
          )}

          <button
            type="submit"
            className="primary-btn full"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </section>

    </div>
  );
}
