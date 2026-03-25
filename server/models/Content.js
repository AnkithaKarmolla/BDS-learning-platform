const mongoose = require("mongoose");

const ContentSchema = new mongoose.Schema({

  year: String,
  subject: String,
  unit: String,
  topic: String,

  subtopics: [String],
  methodology: String,
  quickNotes: String,
  mindMap: String,

  pdfUrl: {
    type: String
  },

  videoUrl: {
    type: String
  },

  theoryNotes: {
    writingExam: { type: String },
    viva: { type: String }
  },

  labNotes: {
    writingExam: { type: String },
    viva: { type: String }
  },

  // ✅ ADD THIS TEST FIELD
  test: [
    {
      question: { type: String },
      options: [{ type: String }],
      answer: { type: String },
      level: { type: String }  // Easy / Medium / Hard (optional but recommended)
    }
  ]

});

module.exports = mongoose.model("Content", ContentSchema);
