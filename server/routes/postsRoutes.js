
import express from "express";
import db from "../config/database.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// All post routes require login
router.use(requireAuth);

// GET HOME FEED
router.get("/", (req, res) => {
  try {
    const currentUserId = req.session.user.id;

    const posts = db.prepare(`
      SELECT
        p.id,
        p.caption,
        p.image_url,
        p.created_at,
        u.id AS author_id,
        u.username AS author_username,
        u.avatar_url AS author_avatar,

        (
          SELECT COUNT(*)
          FROM likes l
          WHERE l.post_id = p.id
        ) AS likes_count,

        EXISTS (
          SELECT 1
          FROM likes l
          WHERE l.post_id = p.id
            AND l.user_id = ?
        ) AS liked_by_me

      FROM posts p
      JOIN users u ON u.id = p.user_id
      ORDER BY p.created_at DESC, p.id DESC
    `).all(currentUserId);

    res.json({
      success: true,
      posts
    });

  } catch (error) {
    console.error("Feed error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load the feed."
    });
  }
});


router.post("/", (req, res) => {
  try {
    const userId = req.session.user.id;
    const caption = req.body.caption?.trim();
    const imageUrl = req.body.image_url?.trim() || "";

    if (!caption) {
      return res.status(400).json({
        success: false,
        message: "Please write a caption."
      });
    }

    const result = db.prepare(`
      INSERT INTO posts (user_id, caption, image_url)
      VALUES (?, ?, ?)
    `).run(userId, caption, imageUrl);

    const post = db.prepare(`
      SELECT
        p.id,
        p.caption,
        p.image_url,
        p.created_at,
        u.id AS author_id,
        u.username AS author_username,
        u.avatar_url AS author_avatar,
        0 AS likes_count,
        0 AS liked_by_me
      FROM posts p
      JOIN users u ON u.id = p.user_id
      WHERE p.id = ?
    `).get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      post
    });
  } catch (error) {
    console.error("Create post error:", error);

    res.status(500).json({
      success: false,
      message: "Could not create post."
    });
  }
});

// LIKE A POST
router.post("/:postId/like", (req, res) => {
  try {
    const postId = Number(req.params.postId);
    const userId = req.session.user.id;

    if (!Number.isInteger(postId) || postId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID."
      });
    }

    const post = db.prepare(`
      SELECT id FROM posts WHERE id = ?
    `).get(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found."
      });
    }

    // INSERT OR IGNORE works with the UNIQUE constraint
    // on (user_id, post_id).
    db.prepare(`
      INSERT OR IGNORE INTO likes (user_id, post_id)
      VALUES (?, ?)
    `).run(userId, postId);

    const likesCount = db.prepare(`
      SELECT COUNT(*) AS count
      FROM likes
      WHERE post_id = ?
    `).get(postId).count;

    res.json({
      success: true,
      liked: true,
      likes_count: likesCount
    });

  } catch (error) {
    console.error("Like error:", error);

    res.status(500).json({
      success: false,
      message: "Could not like this post."
    });
  }
});


router.get("/profile/me", (req, res) => {
  try {
    const userId = req.session.user.id;

    const profile = db.prepare(`
      SELECT
        id,
        username,
        email,
        bio,
        avatar_url,
        created_at
      FROM users
      WHERE id = ?
    `).get(userId);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "User profile not found."
      });
    }

    const posts = db.prepare(`
      SELECT
        p.id,
        p.caption,
        p.image_url,
        p.created_at,
        (SELECT COUNT(*)
         FROM likes l
         WHERE l.post_id = p.id) AS likes_count,
        EXISTS(
          SELECT 1
          FROM likes l
          WHERE l.post_id = p.id
            AND l.user_id = ?
        ) AS liked_by_me
      FROM posts p
      WHERE p.user_id = ?
      ORDER BY p.created_at DESC, p.id DESC
    `).all(userId, userId);

    res.json({
      success: true,
      profile,
      posts
    });
  } catch (error) {
    console.error("Profile error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load profile."
    });
  }
});

// UNLIKE A POST
router.delete("/:postId/like", (req, res) => {
  try {
    const postId = Number(req.params.postId);
    const userId = req.session.user.id;

    if (!Number.isInteger(postId) || postId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID."
      });
    }

    db.prepare(`
      DELETE FROM likes
      WHERE user_id = ? AND post_id = ?
    `).run(userId, postId);

    const likesCount = db.prepare(`
      SELECT COUNT(*) AS count
      FROM likes
      WHERE post_id = ?
    `).get(postId).count;

    res.json({
      success: true,
      liked: false,
      likes_count: likesCount
    });

  } catch (error) {
    console.error("Unlike error:", error);

    res.status(500).json({
      success: false,
      message: "Could not unlike this post."
    });
  }
});

export default router;
