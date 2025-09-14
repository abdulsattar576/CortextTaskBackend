import express from "express";
import cors from "cors";
const app = express();
const port = 5000;

app.use(express.json());
app.use(cors());
let tasks = [
  { id: 1, text: "task 7 week 3" },
  { id: 2, text: "learn express basics" },
];

app.get("/api/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Task text is required" });
  }

  const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;

  const newTask = { id: newId, text };
  tasks.push(newTask);

  res.status(201).json({
    message: "Task added successfully",
    task: newTask,
    tasks,
  });
});

 
app.listen(port, () => {
  console.log(` Server running on http://localhost:${port}`);
});
