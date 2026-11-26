
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Sociao API is running",
  });
});

app.listen(PORT, () => {
  console.log(`Sociao API running on http://localhost:${PORT}`);
});
