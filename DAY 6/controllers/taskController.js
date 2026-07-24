const tasks = require("../data/tasks");

const getTasks = (req, res) => res.json(tasks);

const addTask = (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: "Task title is required" });

  const newTask = {
    id: Date.now(),
    title,
    completed: false,
    createdAt: new Date().toLocaleString(),
  };

  tasks.push(newTask);
  res.status(201).json({ message: "Task Added Successfully", task: newTask });
};

const updateTask = (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) return res.status(404).json({ message: "Task Not Found" });

  task.title = req.body.title || task.title;
  res.json({ message: "Task Updated Successfully", task });
};

const deleteTask = (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) return res.status(404).json({ message: "Task Not Found" });

  tasks.splice(index, 1);
  res.json({ message: "Task Deleted Successfully" });
};

const toggleTask = (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) return res.status(404).json({ message: "Task Not Found" });

  task.completed = !task.completed;
  res.json({ message: "Task Status Updated", task });
};

module.exports = { getTasks, addTask, updateTask, deleteTask, toggleTask };
