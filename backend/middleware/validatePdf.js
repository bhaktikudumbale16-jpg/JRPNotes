
const validatePdf = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Please upload a PDF file.",
    });
  }

  const fileBuffer = req.file.buffer;

  // PDF files start with %PDF-
  const pdfSignature = fileBuffer
    .subarray(0, 5)
    .toString("ascii");

  if (pdfSignature !== "%PDF-") {
    return res.status(400).json({
      success: false,
      message: "Invalid PDF file.",
    });
  }

  next();
};

module.exports = validatePdf;
