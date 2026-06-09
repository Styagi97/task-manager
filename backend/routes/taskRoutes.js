const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

// CREATE
router.post("/create", protect, createTask);

// READ
router.get("/all", protect, getTasks);

// UPDATE
router.put("/update/:id", protect, updateTask);

// DELETE
router.delete("/delete/:id", protect, deleteTask);

module.exports = router;