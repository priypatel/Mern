import mongoose from "mongoose";
import Task from "../models/Task.js";

const validateId = (id) => mongoose.Types.ObjectId.isValid(id);

// CREATE
export const createTask = async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    if (!title || title.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: "Title must be at least 3 characters.",
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() || "",
      completed: Boolean(completed),
    });

    res.status(201).json({ success: true, data: task });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// READ ALL
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json({ success: true, data: tasks });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// READ SINGLE
export const getTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validateId(id))
      return res.status(400).json({ success: false, message: "Invalid ID" });

    const task = await Task.findById(id);
    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });

    res.json({ success: true, data: task });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validateId(id))
      return res.status(400).json({ success: false, message: "Invalid ID" });

    const allowed = ["title", "description", "completed"];
    const updates = {};

    Object.keys(req.body).forEach((key) => {
      if (allowed.includes(key)) updates[key] = req.body[key];
    });

    const updated = await Task.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });

    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validateId(id))
      return res.status(400).json({ success: false, message: "Invalid ID" });

    const deleted = await Task.findByIdAndDelete(id);

    if (!deleted)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });

    res.json({ success: true, message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
