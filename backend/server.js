const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const uploadRoute = require("./routes/upload");
app.use("/api/upload", uploadRoute);

// Test route
app.get("/", (req, res) => {
  res.send("🚀 Resume Analyzer API Running");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🔥 Server running on port ${PORT}`));
