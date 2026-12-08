
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const requestLogger = require("./middleware/requestLogger");

const authRoutes = require("./routes/authRoutes");
const hubRoutes = require("./routes/hubRoutes");
const parcelRoutes = require("./routes/parcelRoutes");

const app = express();

// Basic middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use(requestLogger);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "SwiftParcel API is running",
  });
});

// API routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/hubs", hubRoutes);
app.use("/api/v1/parcels", parcelRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: "API route not found",
  });
});

// Central error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  if (err.code === 11000) {
    return res.status(409).json({
      message: "Duplicate value already exists",
    });
  }

  res.status(500).json({
    message: "Internal server error",
  });
});

// Start server only after MongoDB connects
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`SwiftParcel server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  }
};

startServer();
