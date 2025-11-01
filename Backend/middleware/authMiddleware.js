// Backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  // Check if Authorization header exists and starts with Bearer
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find user by id (exclude password)
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(404).json({ success: false, message: "User not found" });
      }

      next(); // ✅ Proceed to next middleware or controller
    } catch (error) {
      console.error("❌ Auth middleware error:", error.message);
      res.status(401).json({ success: false, message: "Not authorized, invalid token" });
    }
  }

  if (!token) {
    res.status(401).json({ success: false, message: "Not authorized, no token provided" });
  }
};

module.exports = { protect };
