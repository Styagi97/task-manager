const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");


// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB database
connectDB();

//Create express application
const app = express();

 /** 
 *Middleware setup
 *Enables CORS and JSON body parsing 
 */
app.use(cors());
app.use(express.json());

// Import authentication routes
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");


//API Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

/**
 * Test route to check if server is running
 */
app.get("/", (req, res) => {
  res.send("Task Manager Backend Running");
});

// Define server port
const PORT = process.env.PORT || 5000;

//Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});