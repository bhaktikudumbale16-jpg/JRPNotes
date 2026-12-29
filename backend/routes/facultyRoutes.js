
const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const facultyController = require("../controllers/facultyController");

// Check controller functions
if (
  typeof facultyController.createFaculty !== "function" ||
  typeof facultyController.getFaculty !== "function" ||
  typeof facultyController.assignFaculty !== "function" ||
  typeof facultyController.getMySubjects !== "function"
) {
  throw new Error("One or more faculty controller functions are missing");
}

// CREATE FACULTY - Admin only
router.post(
  "/",
  auth,
  allowRoles("admin"),
  facultyController.createFaculty
);

// GET ALL FACULTY - Admin only
router.get(
  "/",
  auth,
  allowRoles("admin"),
  facultyController.getFaculty
);

// ASSIGN DEPARTMENT AND SUBJECT - Admin only
router.put(
  "/assign",
  auth,
  allowRoles("admin"),
  facultyController.assignFaculty
);

// GET LOGGED-IN FACULTY'S SUBJECTS
router.get(
  "/my-subjects",
  auth,
  facultyController.getMySubjects
);

module.exports = router;
