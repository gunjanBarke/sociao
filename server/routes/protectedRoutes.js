
import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/test", requireAuth, (req, res) => {
  res.json({
    success: true,
    message: "You have access to protected content.",
    user: req.session.user
  });
});

export default router;
