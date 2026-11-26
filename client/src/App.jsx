
import { useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api";

function App() {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const validUsername = username.trim().length >= 3;
  const validPassword = password.length >= 8;

  const canSubmit = isSignup
    ? validUsername && validEmail && validPassword
    : validEmail && password.length > 0;

  function changeMode(signup) {
    setIsSignup(signup);
    setError("");
    setUsername("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!canSubmit || loading) return;

    setLoading(true);

    try {
      const endpoint = isSignup ? "/auth/signup" : "/auth/login";

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          ...(isSignup ? { username: username.trim() } : {}),
          email: email.trim(),
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed.");
      }

      setUser(data.user);
      setError("");
      setPassword("");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      const response = await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include"
      });

      if (!response.ok) {
        throw new Error("Logout failed.");
      }

      setUser(null);
      changeMode(false);

    } catch (err) {
      setError(err.message);
    }
  }

  if (user) {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <h1 className="brand">sociao.</h1>
          <h2>Welcome, {user.username}!</h2>
          <p>You are successfully logged in.</p>
          <button className="submit-btn" onClick={handleLogout}>
            Log out
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand">sociao.</div>

        <h2>{isSignup ? "Create your account" : "Welcome back"}</h2>

        <p className="subtitle">
          {isSignup
            ? "Join your community and share your moments."
            : "Log in to connect with your community."}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
              />
            </div>
          )}

          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
              />

              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            type="submit"
            className="submit-btn"
            disabled={!canSubmit || loading}
          >
            {loading
              ? "Please wait..."
              : isSignup
                ? "Create Account"
                : "Login"}
          </button>
        </form>

        <div className="switch-auth">
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <button onClick={() => changeMode(!isSignup)}>
            {isSignup ? "Log in" : "Create Account"}
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;
