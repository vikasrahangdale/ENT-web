const express = require("express");
const multer = require("multer");
const { sendContactEmail } = require("../controllers/contactController");

const router = express.Router();

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

router.post("/send", upload.single("file"), sendContactEmail);

module.exports = router;
