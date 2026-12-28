import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

const studentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, trim: true, unique: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 1 },
  branch: { type: String, required: true, trim: true }
}, { timestamps: true });

const Student = mongoose.model("Student", studentSchema);

app.get("/", (_req, res) => res.json({ message: "FSD Workshop-I Student API" }));

app.post("/students", async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) { next(error); }
});

app.get("/students", async (_req, res, next) => {
  try { res.status(200).json(await Student.find().sort({ createdAt: -1 })); }
  catch (error) { next(error); }
});

app.put("/students/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid student id" });
    const student = await Student.findByIdAndUpdate(req.params.id, req.body,
      { new: true, runValidators: true });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (error) { next(error); }
});

app.delete("/students/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid student id" });
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student deleted", student });
  } catch (error) { next(error); }
});

app.use((error, _req, res, _next) => {
  if (error.name === "ValidationError" || error.code === 11000)
    return res.status(400).json({ message: error.message });
  console.error(error);
  res.status(500).json({ message: "Internal server error" });
});

const PORT = process.env.PORT || 3003;
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("MONGODB_URI is missing. Copy .env.example to .env and configure it.");
  process.exit(1);
}
try {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`Student API running at http://localhost:${PORT}`));
} catch (error) {
  console.error("MongoDB connection failed:", error.message);
  process.exit(1);
}
