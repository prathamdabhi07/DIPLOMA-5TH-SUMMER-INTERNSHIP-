const express = require("express");
const router = express.Router();

const {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
  toggleTask,
} = require("../controllers/taskController");

router.get("/", getTasks);
router.post("/", addTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.patch("/:id", toggleTask);

module.exports = router;
