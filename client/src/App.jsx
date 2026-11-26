
import { useEffect, useState } from "react";
import "./App.css";
import CreatePost from "./CreatePost";

const API_URL = "http://localhost:5000/api";

function App() {
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);

  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [activePage, setActivePage] = useState("feed");

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [posts, setPosts] = useState([]);
  const [feedLoading, setFeedLoading] = useState(false);
  const [feedError, setFeedError] = useState("");
  const [updatingLikes, setUpdatingLikes] = useState([]);

  const [profile, setProfile] = useState(null);
  const [profilePosts, setProfilePosts] = useState([]);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");
  
  const validEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const validUsername = username.trim().length >= 3;
  const validPassword = password.length >= 8;

  const canSubmit = isSignup
    ? validUsername && validEmail && validPassword
    : validEmail && password.length > 0;

  // Restore session after page refresh
  useEffect(() => {
    async function restoreSession() {
      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          credentials: "include"
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        }
      } catch (error) {
        console.error("Session restoration failed:", error);
      } finally {
        setAuthChecking(false);
      }
    }

    restoreSession();
  }, []);

  // Load feed whenever an authenticated user is available
  useEffect(() => {
    if (!user) {
      setPosts([]);
      return;
    }

    async function loadFeed() {
      setFeedLoading(true);
      setFeedError("");

      try {
        const response = await fetch(`${API_URL}/posts`, {
          credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load feed.");
        }

        setPosts(data.posts);
      } catch (error) {
        setFeedError(error.message);
      } finally {
        setFeedLoading(false);
      }
    }

    loadFeed();
  }, [user]);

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
      setPassword("");
      setError("");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }


const loadProfile = async () => {
  setProfileLoading(true);
  setProfileError("");

  try {
    const response = await fetch(`${API_URL}/posts/profile/me`, {
      credentials: "include"
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not load profile.");
    }

    setProfile(data.profile);
    setProfilePosts(data.posts);
  } catch (error) {
    setProfileError(error.message);
  } finally {
    setProfileLoading(false);
  }
};

  async function handleLogout() {
    setError("");

    try {
      const response = await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Logout failed.");
      }

      setUser(null);
      changeMode(false);
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleLike(post) {
    if (updatingLikes.includes(post.id)) return;

    setUpdatingLikes((current) => [...current, post.id]);

    try {
      const method = post.liked_by_me ? "DELETE" : "POST";

      const response = await fetch(
        `${API_URL}/posts/${post.id}/like`,
        {
          method,
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not update like.");
      }

      setPosts((currentPosts) =>
        currentPosts.map((item) =>
          item.id === post.id
            ? {
                ...item,
                liked_by_me: data.liked,
                likes_count: data.likes_count
              }
            : item
        )
      );
    } catch (error) {
      setFeedError(error.message);
    } finally {
      setUpdatingLikes((current) =>
        current.filter((id) => id !== post.id)
      );
    }
  }

  if (authChecking) {
    return (
      <main className="auth-page">
        <p>Loading Sociao...</p>
      </main>
    );
  }

  // LOGIN / SIGNUP SCREEN
  if (!user) {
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
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your username"
                />
              </div>
            )}

            <div className="form-group">
              <label>Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label>Password</label>

              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your password"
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

  // HOME FEED
  return (
    
    <main className="feed-page">
      <header className="feed-header">
        <h1 className="brand">sociao.</h1>
        <button onClick={() => setActivePage("create")}>
           + Create Post
        </button>
        <div className="header-user">
          <span>@{user.username}</span>
          <button onClick={handleLogout}>Log out</button>
        </div>
      </header>


{activePage === "create" ? (
  <CreatePost
    onCancel={() => setActivePage("feed")}
    onCreated={() => {
      setPosts((currentPosts) => [newPost, ...currentPosts]);
      setActivePage("feed");
      // The feed will be refreshed in the next step.
    }}
  />
) : (
  // Keep your existing feed JSX here
  <main className="feed-container">
    {/* Your existing feed content */}
  </main>
)}


{activePage === "profile" ? (
  <main className="profile-container">
    {profileLoading ? (
      <p>Loading profile...</p>
    ) : profileError ? (
      <p className="error-message">{profileError}</p>
    ) : profile ? (
      <>
        <section className="profile-header">
          <div className="profile-avatar">
            {profile.username.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2>@{profile.username}</h2>
            <p>{profile.email}</p>
            <p>{profile.bio || "No bio added yet."}</p>
          </div>
        </section>

        <div className="profile-stats">
          <div>
            <strong>{profilePosts.length}</strong>
            <span>Posts</span>
          </div>
        </div>

        <h3>Your Posts</h3>

        {profilePosts.length === 0 ? (
          <p>You haven't shared any posts yet.</p>
        ) : (
          <div className="profile-post-grid">
            {profilePosts.map(post => (
              <article className="profile-post" key={post.id}>
                {post.image_url ? (
                  <img src={post.image_url} alt="Your post" />
                ) : (
                  <div className="profile-post-caption">
                    {post.caption}
                  </div>
                )}
                <p>{post.caption}</p>
                <small>❤️ {post.likes_count}</small>
              </article>
            ))}
          </div>
        )}
      </>
    ) : null}
  </main>
) : (
  <main>
    {/* Keep your existing feed JSX here */}
  </main>
)}

      <section className="feed-container">
        <h2>Home Feed</h2>

        {feedLoading && <p>Loading posts...</p>}

        {feedError && (
          <div className="error-message">
            {feedError}
          </div>
        )}

        {!feedLoading && !feedError && posts.length === 0 && (
          <p>No posts yet. Be the first to share something!</p>
        )}

        {posts.map((post) => (
          <article className="post-card" key={post.id}>
            <div className="post-author">
              <div className="avatar">
                {post.author_username?.[0]?.toUpperCase()}
              </div>

              <strong>@{post.author_username}</strong>
            </div>

            {post.image_url && (
              <img
                className="post-image"
                src={post.image_url}
                alt={post.caption}
              />
            )}

            <div className="post-content">
              <p>{post.caption}</p>

              <button
                className={`like-button ${
                  post.liked_by_me ? "liked" : ""
                }`}
                disabled={updatingLikes.includes(post.id)}
                onClick={() => handleLike(post)}
              >
                {post.liked_by_me ? "♥" : "♡"}
                <span>{post.likes_count}</span>
              </button>
            </div>

<nav className="bottom-nav">
  <button
    className={activePage === "feed" ? "active" : ""}
    onClick={() => setActivePage("feed")}
  >
    🏠 <span>Home</span>
  </button>

  <button
    className={activePage === "profile" ? "active" : ""}
    onClick={() => {
      setActivePage("profile");
      loadProfile();
    }}
  >
    👤 <span>Profile</span>
  </button>
</nav>

          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
