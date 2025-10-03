const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());
// Import tasks routes

const connectDB = require("./src/config/db");
require("dotenv").config();
// Connect to MongoDB
connectDB();


const authRoutes = require('./src/routes/auth.routes');
const taskRoutes = require('./src/routes/tasks');
// const taskRoutes = require("./routes/tasks");



app.use('/api/auth', authRoutes);


app.use("/api/tasks", taskRoutes);  // <- /api/tasks صحيح

// Test route
app.get("/", (req, res) => {
  res.send("Task Manager API is running marwac");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
