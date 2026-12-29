
const Department = require("../models/Department");

// Create Department
exports.createDepartment = async (req, res) => {
  try {
    const { name, code, description } = req.body;

    if (!name || !code) {
      return res.status(400).json({
        message: "Department name and code are required"
      });
    }

    const normalizedCode = code.trim().toUpperCase();

    const existingDepartment = await Department.findOne({
      $or: [
        { name: name.trim() },
        { code: normalizedCode }
      ]
    });

    if (existingDepartment) {
      return res.status(409).json({
        message: "Department already exists"
      });
    }

    const department = await Department.create({
      name: name.trim(),
      code: normalizedCode,
      description
    });

    return res.status(201).json({
      message: "Department created successfully",
      department
    });

  } catch (error) {
    console.error("Department Error:", error);

    return res.status(500).json({
      message: "Error creating department"
    });
  }
};

// Get Departments
exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.find({
      isActive: true
    });

    return res.status(200).json(departments);

  } catch (error) {
    console.error("Fetch Department Error:", error);

    return res.status(500).json({
      message: "Error fetching departments"
    });
  }
};
