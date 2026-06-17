import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import userRoutes from "./src/routes/user.routes.js"
dotenv.config();
const PORT = process.env.PORT || 9000;

const app = express();

// middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL,
  }),
);
app.use(express.json());

app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
  });
});
