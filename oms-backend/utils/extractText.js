const fs = require("fs");
const pdfParse = require("pdf-parse").default;
const Tesseract = require("tesseract.js");

async function extractText(file) {
  try {
    const filePath = file.path;

    console.log("Processing file:", filePath);
    console.log("Mime type:", file.mimetype);

    // PDF handling
    if (file.mimetype === "application/pdf") {
      console.log("Using pdf-parse...");

      const buffer = fs.readFileSync(filePath);
      const data = await pdfParse(buffer);

      console.log("PDF text extracted");

      return data.text || "No text found in PDF";
    }

    // Image handling
    if (
      file.mimetype === "image/png" ||
      file.mimetype === "image/jpeg" ||
      file.mimetype === "image/jpg"
    ) {
      console.log("Using Tesseract OCR...");

      const result = await Tesseract.recognize(filePath, "eng", {
        logger: (m) => console.log(m),
      });

      console.log("OCR finished");

      return result.data.text || "No text detected";
    }

    return "Unsupported file type";

  } catch (error) {
    console.error("Text extraction error:", error);
    return "Failed to extract text";
  }
}

module.exports = extractText;