const express = require("express");
const protect = require("../middleware/authMiddleware");
const { getTasks, addTask, updateTask, deleteTask } = require("../controllers/taskController");

const router = express.Router();

router.get("/", protect, getTasks);
router.post("/", protect, addTask);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

module.exports = router;
