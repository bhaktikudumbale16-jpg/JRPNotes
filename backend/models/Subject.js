
// const mongoose = require("mongoose");

// const subjectSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//       trim: true
//     },

//     code: {
//       type: String,
//       required: true,
//       uppercase: true,
//       trim: true
//     },

//     departmentId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Department",
//       required: true
//     },

//     semester: {
//       type: Number,
//       required: true,
//       min: 1
//     },

//     description: {
//       type: String,
//       default: ""
//     },

//     isActive: {
//       type: Boolean,
//       default: true
//     }
//   },
//   {
//     timestamps: true
//   }
// );

// // Prevent duplicate subject codes within a department and semester
// subjectSchema.index(
//   { departmentId: 1, semester: 1, code: 1 },
//   { unique: true }
// );

// module.exports = mongoose.model("Subject", subjectSchema);
const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    code: {
      type: String,
      required: true,
      uppercase: true,
      trim: true
    },
    departmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true
    },
    semester: {
      type: Number,
      required: true,
      min: 1
    },
    description: {
      type: String,
      default: ""
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

subjectSchema.index(
  { departmentId: 1, semester: 1, code: 1 },
  { unique: true }
);

module.exports = mongoose.model("Subject", subjectSchema);