// backend/index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware
app.use(cors({
  origin: "http://localhost:3000", // Frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));
app.use(express.json());

// ✅ Import Routes
const UserRoutes = require("./routes/UserRoutes");
const ClientRoutes = require("./routes/ClientRoutes");
const ProjectRoutes = require("./routes/ProjectRoutes");

// ✅ API Routes
app.use("/api/users", UserRoutes);
app.use("/api/clients", ClientRoutes);
app.use("/api/projects", ProjectRoutes);

// ✅ Root Route (Health Check)
app.get("/", (req, res) => {
  res.status(200).json({ message: "Jay Construction Backend is running successfully 🚀" });
});

// ✅ MongoDB Connection
const mongoURI = process.env.MONGODB_URI;

if (!mongoURI) {
  console.error("❌ Error: MONGODB_URI not found in .env file");
  process.exit(1);
}

mongoose
  .connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    app.listen(PORT, () =>
      console.log(`🚀 Server running at http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });
