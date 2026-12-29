const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const {
  createSubject,
  getSubjects
} = require("../controllers/subjectController");

// Admin can create subjects
router.post("/", auth, allowRoles("admin"), createSubject);

// Authenticated users can view subjects
router.get("/", auth, getSubjects);

module.exports = router;