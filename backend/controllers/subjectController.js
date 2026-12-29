const Subject = require("../models/Subject");
const Department = require("../models/Department");

// CREATE SUBJECT
exports.createSubject = async (req, res) => {
  try {
    const {
      name,
      code,
      departmentId,
      semester,
      description
    } = req.body;

    if (!name || !code || !departmentId || !semester) {
      return res.status(400).json({
        message: "All required fields must be provided"
      });
    }

    const department = await Department.findById(departmentId);

    if (!department || !department.isActive) {
      return res.status(404).json({
        message: "Department not found or inactive"
      });
    }

    const subject = await Subject.create({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      departmentId,
      semester,
      description
    });

    res.status(201).json({
      message: "Subject created successfully",
      subject
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This subject already exists in this semester"
      });
    }

    console.error("Subject Error:", error);
    res.status(500).json({
      message: "Error creating subject"
    });
  }
};

// GET SUBJECTS
exports.getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({ isActive: true })
      .populate("departmentId", "name code");

    res.status(200).json(subjects);

  } catch (error) {
    console.error("Fetch Subject Error:", error);
    res.status(500).json({
      message: "Error fetching subjects"
    });
  }
};