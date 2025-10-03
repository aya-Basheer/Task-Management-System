// src/routes/tasks.js
const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/auth');

// Get all tasks of current user (with simple pagination)
router.get('/', auth, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const filter = { owner: req.user.id };
    if (req.query.completed) filter.completed = req.query.completed === 'true';
    const tasks = await Task.find(filter).sort('-createdAt').skip(skip).limit(limit);
    res.json({ tasks, page });
  } catch (err) { next(err); }
});

// Create a task (owner = current user)
router.post('/', auth, async (req, res, next) => {
  try {
    const data = { ...req.body, owner: req.user.id };
    const task = await Task.create(data);
    // emit socket event if you integrated io (later)
    res.status(201).json(task);
  } catch (err) { next(err); }
});

// Update (only owner)
router.put('/:id', auth, async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.owner.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) { next(err); }
});

// Delete (only owner)
router.delete('/:id', auth, async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.owner.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
