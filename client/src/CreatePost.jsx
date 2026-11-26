
import { useState } from "react";

const API_URL = "http://localhost:5000/api";

function CreatePost({ onCancel, onCreated }) {
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (!caption.trim()) {
      setError("Please write a caption.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          caption: caption.trim(),
          image_url: imageUrl.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not create post.");
      }

      onCreated(data.post);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="create-post-page">
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="caption">Caption</label>
        <textarea
          id="caption"
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
          placeholder="What's on your mind?"
          rows={5}
          required
        />

        <label htmlFor="imageUrl">Image URL (optional)</label>
        <input
          id="imageUrl"
          type="url"
          value={imageUrl}
          onChange={(event) => setImageUrl(event.target.value)}
          placeholder="https://example.com/image.jpg"
        />

        {error && <p className="error-message">{error}</p>}

        <button type="submit" disabled={loading || !caption.trim()}>
          {loading ? "Publishing..." : "Publish Post"}
        </button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </main>
  );
}

export default CreatePost;
