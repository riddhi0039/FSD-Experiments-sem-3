import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

const schema = new mongoose.Schema({
  rollNo: { type: String, required: true, trim: true, unique: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 1 },
  branch: { type: String, required: true, trim: true }
}, { timestamps: true });
const Student = mongoose.model("Student", schema);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/students", async (_req, res, next) => {
  try { res.json(await Student.find().sort({ createdAt: -1 })); } catch (e) { next(e); }
});
app.post("/api/students", async (req, res, next) => {
  try { res.status(201).json(await Student.create(req.body)); } catch (e) { next(e); }
});
app.delete("/api/students/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid id" });
    const item = await Student.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Deleted", item });
  } catch (e) { next(e); }
});
app.put("/api/students/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid id" });
    const item = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: "Student not found" });
    res.json(item);
  } catch (e) { next(e); }
});
app.use((e, _req, res, _next) => res.status(400).json({ message: e.message }));
const port = process.env.PORT || 5000;
if (!process.env.MONGODB_URI) {
  console.error("Set MONGODB_URI in backend/.env");
  process.exit(1);
}
try {
  await mongoose.connect(process.env.MONGODB_URI);
  app.listen(port, "0.0.0.0", () => console.log(`Backend running on port ${port}`));
} catch (e) { console.error(e.message); process.exit(1); }
