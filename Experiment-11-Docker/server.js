import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());
app.get("/", (_req, res) => res.json({ message: "Node.js + MongoDB container is running" }));
app.get("/health", (_req, res) => res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" }));

const port = process.env.PORT || 3004;
const mongoUri = process.env.MONGODB_URI || "mongodb://mongo:27017/dockerWorkshop";
try {
  await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB");
  app.listen(port, "0.0.0.0", () => console.log(`App listening on port ${port}`));
} catch (error) {
  console.error("MongoDB connection failed:", error.message);
  process.exit(1);
}
