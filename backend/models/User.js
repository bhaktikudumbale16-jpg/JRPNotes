// // const mongoose = require("mongoose");

// // const userSchema = new mongoose.Schema({
// //   role: {
// //     type: String,
// //     enum: ["admin", "user"],
// //     default: "user",
// //   },
// //   name: {
// //     type: String,
// //     required: true,
// //   },
// //   email: {
// //     type: String,
// //     required: true,
// //     unique: true,
// //   },
// //   password: {
// //     type: String,
// //     required: true,
// //   }
// // });

// // module.exports = mongoose.model("User", userSchema);

// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema(
//   {
//     role: {
//       type: String,
//       enum: ["admin", "faculty", "student"],
//       default: "student",
//     },

//     name: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     email: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//       trim: true,
//     },

//     password: {
//       type: String,
//       required: true,
//     },

//     status: {
//       type: String,
//       enum: ["active", "suspended"],
//       default: "active",
//     },

//     departmentIds: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Department",
//       },
//     ],

//     assignedSubjectIds: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Subject",
//       },
//     ],
//   },
//   {
//     timestamps: true,
//   }
// );

// module.exports = mongoose.model("User", userSchema);

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["admin", "faculty", "student"],
      default: "student",
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "suspended"],
      default: "active",
    },

    // Academic Department
    department: {
      type: String,
      enum: ["Computer Science & Applications", "Fashion Design", "Clinical Laboratory Science", "Microbiology"],
    },

    // Academic Programme
    program: {
      type: String,
      enum: ["Bachelor of Computer Applications", "M.Sc. Computer Science", "Fashion Design", "B.Sc. Clinical Laboratory Science", "B.Sc. Microbiology", "M.Sc. Microbiology"],
    },

    // Current Year of Study
    studyYear: {
      type: String,
      enum: ["Year 1", "Year 2", "Year 3", "Year 4"],
    },

    departmentIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department",
      },
    ],

    assignedSubjectIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subject",
      },
    ],
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema);
