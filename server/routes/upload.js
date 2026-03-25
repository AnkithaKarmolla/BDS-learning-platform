const express = require("express");
const multer = require("multer");

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });

router.post("/upload-pdf", upload.single("pdf"), (req, res) => {

  const pdfUrl = "http://localhost:5000/uploads/" + req.file.filename;

  res.json({
    message: "PDF uploaded successfully",
    pdfUrl: pdfUrl
  });

});

module.exports = router;