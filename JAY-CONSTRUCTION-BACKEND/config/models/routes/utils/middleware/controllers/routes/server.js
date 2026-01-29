const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/contact", require("./routes/contact"));
app.use("/api/auth", require("./routes/auth"));

// Default route
app.get("/", (req, res) => {
  res.send("Jay Construction Backend is running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
