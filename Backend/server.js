require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");
const contactRoutes = require( "./routes/contactRoutes.js");
const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(helmet());
app.use(express.json());
app.use(cors({
  origin: ["http://localhost:5173", "https://your-frontend-url.vercel.app"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// Routes
app.use("/admin", authRoutes);
app.use("/admin", blogRoutes);
app.use("/contact", contactRoutes);

// Health check route
app.get("/", (req, res) => {
  res.send("✅ Server running successfully!");
});




const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
