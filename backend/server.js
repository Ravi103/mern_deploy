const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

const Student = mongoose.model("Student", {
  name: String,
  email: String,
});

app.get("/api/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.post("/api/students", async (req, res) => {
  const student = await Student.create(req.body);
  res.json(student);
});

app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running" });
});

app.listen(5000, "127.0.0.1", () => {
  console.log("Server running on port 5000");
});
