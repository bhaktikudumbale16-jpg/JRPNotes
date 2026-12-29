
const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const {
  createDepartment,
  getDepartments
} = require("../controllers/departmentController");

// Admin only: Create Department
router.post(
  "/",
  auth,
  allowRoles("admin"),
  createDepartment
);

// Logged-in users: Get all active Departments
router.get(
  "/",
  auth,
  getDepartments
);

module.exports = router;
