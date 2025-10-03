const express = require("express");
const router = express.Router();

// Array مؤقت لتخزين المهام (بدون قاعدة بيانات الآن)
let tasks = [];


// 🟢 Get all tasks
router.get("/", (req, res) => {
  res.json(tasks);
});



// 🟢 Create a new task
router.post("/", (req, res) => {
  const { title, description } = req.body;
  const newTask = {
    id: tasks.length + 1,
    title,
    description,
    completed: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 🟢 Update a task
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;

  const task = tasks.find(t => t.id == id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  task.title = title ?? task.title;
  task.description = description ?? task.description;
  task.completed = completed ?? task.completed;

  res.json(task);
});

// 🟢 Delete a task
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(t => t.id != id);
  res.json({ message: "Task deleted" });
});

module.exports = router;
