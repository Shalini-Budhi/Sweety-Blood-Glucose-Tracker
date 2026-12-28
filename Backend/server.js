
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./src/config/config");

// Import routes
const authRoutes = require("./src/routes/authRoutes");
const readingRoutes = require("./src/routes/readingRoutes");
const reportRoutes = require("./src/routes/reportRoutes");

const app = express();

// Allowed frontend domains
const allowedOrigins = [
  "http://localhost:5173",
  "https://sweety-blood-glucose-tracker-ten.vercel.app"
];

// CORS middleware
app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// Parse JSON
app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/readings", readingRoutes);
app.use("/api/reports", reportRoutes);

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Sweety API is running"
  });
});

// Start server
const PORT = process.env.PORT || 9000;

connectDB()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server started on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });
