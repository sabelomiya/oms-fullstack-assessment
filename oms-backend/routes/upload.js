const express = require("express");
const multer = require("multer");

const router = express.Router();

const calculateAge = require("../utils/calculateAge");
const extractText = require("../utils/extractText");

// store files locally
const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    console.log("Upload received");

    const { firstName, lastName, dateOfBirth } = req.body;
    const file = req.file;

    console.log("Body:", req.body);
    console.log("File:", file);

    if (!firstName || !lastName || !dateOfBirth || !file) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }

    console.log("Calculating age...");
    const age = calculateAge(dateOfBirth);

    const fullName = `${firstName} ${lastName}`;

    console.log("Extracting text...");
    const text = await extractText(file);

    console.log("Text extraction finished");

    res.json({
      fullname: fullName,
      age,
      extractText: text,
    });

  } catch (error) {
    console.error("Upload error:", error);

    res.status(500).json({
      error: "File processing failed",
    });
  }
});

module.exports = router;