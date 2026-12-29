// const mongoose = require("mongoose");

// const noteSchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   },
//   title: {
//     type: String,
//     required: true
//   },
//   pdfFile: {
//   type: String,
//   required: false
// },

//   description: {
//     type: String,
//     required: true
//   },
//   status: {
//     type: String,
//     enum: ["active", "completed"],
//     default: "active"
//   }
// }, { timestamps: true });

// module.exports = mongoose.model("Note", noteSchema);

const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    // Who uploaded this resource?
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    // Academic resource classification
    departmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true
    },

    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true
    },

    semester: {
      type: Number,
      required: true,
      min: 1
    },

    category: {
      type: String,
      enum: [
        "lecture-notes",
        "practical",
        "question-paper",
        "important-questions",
        "syllabus",
        "assignment",
        "reference"
      ],
      required: true
    },

    // Private storage path, not a public URL
    pdfFile: {
      type: String,
      required: true
    },

    originalFileName: String,

    fileSize: Number,

    // Admin approval workflow
    status: {
      type: String,
      enum: ["pending", "published", "rejected", "archived"],
      default: "pending"
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    reviewedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);
