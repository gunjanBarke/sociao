
import express from "express";
import bcrypt from "bcryptjs";

import db from "../config/database.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// SIGN UP
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required."
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address."
      });
    }

    if (normalizedUsername.length < 3) {
      return res.status(400).json({
        success: false,
        message: "Username must contain at least 3 characters."
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters."
      });
    }

    const existingUser = db.prepare(`
      SELECT id FROM users
      WHERE email = ? OR username = ?
    `).get(normalizedEmail, normalizedUsername);

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email or username already exists."
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = db.prepare(`
      INSERT INTO users (username, email, password_hash)
      VALUES (?, ?, ?)
    `).run(normalizedUsername, normalizedEmail, passwordHash);

    const user = db.prepare(`
      SELECT id, username, email, bio, avatar_url
      FROM users WHERE id = ?
    `).get(result.lastInsertRowid);

    req.session.user = user;

    res.status(201).json({
      success: true,
      message: "Account created successfully.",
      user
    });

  } catch (error) {
    console.error("Signup error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong during signup."
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = db.prepare(`
      SELECT * FROM users WHERE email = ?
    `).get(normalizedEmail);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    req.session.regenerate((error) => {
      if (error) {
        return res.status(500).json({
          success: false,
          message: "Could not create login session."
        });
      }

      const safeUser = {
        id: user.id,
        username: user.username,
        email: user.email,
        bio: user.bio,
        avatar_url: user.avatar_url
      };

      req.session.user = safeUser;

      req.session.save((saveError) => {
        if (saveError) {
          return res.status(500).json({
            success: false,
            message: "Could not save login session."
          });
        }

        res.json({
          success: true,
          message: "Login successful.",
          user: safeUser
        });
      });
    });

  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong during login."
    });
  }
});

// GET CURRENT USER
router.get("/me", requireAuth, (req, res) => {
  res.json({
    success: true,
    user: req.session.user
  });
});

// LOGOUT
router.post("/logout", requireAuth, (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        success: false,
        message: "Could not log out."
      });
    }

    res.clearCookie("sociao.sid", {
      httpOnly: true,
      sameSite: "lax",
      secure: false
    });

    res.json({
      success: true,
      message: "Logged out successfully."
    });
  });
});

export default router;
