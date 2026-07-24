const express = require("express");

const app = express();

const taskRoutes = require("./routes/taskRoutes");

app.use(express.json());
app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to Node.js Todo API");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});
