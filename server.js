import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Spin wheel API
app.post("/spin", (req, res) => {
  const rewards = ["10 Coins", "20 Coins", "50 Coins", "Free Spin", "Try Again"];
  const result = rewards[Math.floor(Math.random() * rewards.length)];
  res.json({ result });
});

// Port config for Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
