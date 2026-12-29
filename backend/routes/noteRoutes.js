
const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const upload = require("../middleware/uploadMiddleware");
const validatePdf = require("../middleware/validatePdf");

const {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
  getPendingNotes,
  reviewNote,
  getNoteFile,
} = require("../controllers/noteController");

// Faculty and Admin: Upload PDF
router.post(
  "/create",
  auth,
  allowRoles("admin", "faculty"),
  upload.single("pdf"),
  validatePdf,
  createNote
);

// Get notes according to user role
router.get("/", auth, getNotes);

// Admin: Get pending notes
router.get(
  "/pending",
  auth,
  allowRoles("admin"),
  getPendingNotes
);

// Admin: Publish or Reject note
router.patch(
  "/:id/review",
  auth,
  allowRoles("admin"),
  reviewNote
);

// Update note details
router.put(
  "/:id",
  auth,
  allowRoles("admin", "faculty"),
  updateNote
);

// Delete note
router.delete(
  "/:id",
  auth,
  allowRoles("admin", "faculty"),
  deleteNote
);

// View or Download PDF
router.get(
  "/:id/file",
  auth,
  allowRoles("admin", "faculty", "student"),
  getNoteFile
);

module.exports = router;
