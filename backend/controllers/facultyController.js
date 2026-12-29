
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const Department = require("../models/Department");
const Subject = require("../models/Subject");

// ========================================
// CREATE FACULTY
// ========================================
exports.createFaculty = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const faculty = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "faculty",
      status: "active",
      departmentIds: [],
      assignedSubjectIds: []
    });

    return res.status(201).json({
      message: "Faculty created successfully",
      faculty: {
        id: faculty._id,
        name: faculty.name,
        email: faculty.email,
        role: faculty.role,
        status: faculty.status
      }
    });

  } catch (error) {
    console.error("Create Faculty Error:", error);

    return res.status(500).json({
      message: "Error creating faculty"
    });
  }
};


// ========================================
// GET ALL FACULTY
// ========================================
exports.getFaculty = async (req, res) => {
  try {
    const faculty = await User.find({
      role: "faculty"
    })
      .select("-password")
      .populate("departmentIds", "name code")
      .populate("assignedSubjectIds", "name code semester");

    return res.status(200).json(faculty);

  } catch (error) {
    console.error("Fetch Faculty Error:", error);

    return res.status(500).json({
      message: "Error fetching faculty"
    });
  }
};


// ========================================
// ASSIGN DEPARTMENT AND SUBJECT
// ========================================
exports.assignFaculty = async (req, res) => {
  try {
    const { facultyId, departmentId, subjectId } = req.body;

    if (
      !mongoose.isValidObjectId(facultyId) ||
      !mongoose.isValidObjectId(departmentId) ||
      !mongoose.isValidObjectId(subjectId)
    ) {
      return res.status(400).json({
        message: "Invalid Faculty, Department or Subject ID"
      });
    }

    const faculty = await User.findOne({
      _id: facultyId,
      role: "faculty",
      status: "active"
    });

    if (!faculty) {
      return res.status(404).json({
        message: "Active faculty not found"
      });
    }

    const department = await Department.findOne({
      _id: departmentId,
      isActive: true
    });

    if (!department) {
      return res.status(404).json({
        message: "Department not found or inactive"
      });
    }

    const subject = await Subject.findOne({
      _id: subjectId,
      departmentId: departmentId,
      isActive: true
    });

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found in this department"
      });
    }

    if (
      !faculty.departmentIds.some(
        id => id.equals(department._id)
      )
    ) {
      faculty.departmentIds.push(department._id);
    }

    if (
      !faculty.assignedSubjectIds.some(
        id => id.equals(subject._id)
      )
    ) {
      faculty.assignedSubjectIds.push(subject._id);
    }

    await faculty.save();

    return res.status(200).json({
      message: "Faculty assigned successfully",
      faculty: {
        id: faculty._id,
        name: faculty.name,
        email: faculty.email,
        departmentIds: faculty.departmentIds,
        assignedSubjectIds: faculty.assignedSubjectIds
      }
    });

  } catch (error) {
    console.error("Faculty Assignment Error:", error);

    return res.status(500).json({
      message: "Error assigning faculty"
    });
  }
};


// ========================================
// GET LOGGED-IN FACULTY'S ASSIGNED SUBJECTS
// ========================================
exports.getMySubjects = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "faculty") {
      return res.status(403).json({
        message: "Only faculty can access their assigned subjects"
      });
    }

    const faculty = await User.findById(req.user._id)
      .select("name email departmentIds assignedSubjectIds")
      .populate("departmentIds", "name code")
      .populate(
        "assignedSubjectIds",
        "name code semester departmentId"
      );

    if (!faculty) {
      return res.status(404).json({
        message: "Faculty not found"
      });
    }

    return res.status(200).json({
      message: "Assigned subjects fetched successfully",
      faculty
    });

  } catch (error) {
    console.error("Get My Subjects Error:", error);

    return res.status(500).json({
      message: "Error fetching assigned subjects"
    });
  }
};
