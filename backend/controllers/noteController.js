
const Note = require("../models/Note");
const Subject = require("../models/Subject");
const supabase = require("../config/supabase");
const mongoose = require("mongoose");

const BUCKET = process.env.SUPABASE_BUCKET;

// CREATE NOTE + UPLOAD PDF
exports.createNote = async (req, res) => {
  let uploadedPath = null;

  try {
    const {
      title,
      description,
      departmentId,
      subjectId,
      semester,
      category,
    } = req.body;

    if (
      !title ||
      !description ||
      !departmentId ||
      !subjectId ||
      !semester ||
      !category
    ) {
      return res.status(400).json({
        message: "All note details are required.",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(departmentId) ||
      !mongoose.Types.ObjectId.isValid(subjectId)
    ) {
      return res.status(400).json({
        message: "Invalid department or subject ID.",
      });
    }

    const subject = await Subject.findOne({
      _id: subjectId,
      departmentId,
      semester: Number(semester),
      isActive: true,
    });

    if (!subject) {
      return res.status(404).json({
        message: "Subject not found or inactive.",
      });
    }

    // Faculty can upload only to assigned subjects
    if (
      req.user.role === "faculty" &&
      !req.user.assignedSubjectIds.some(
        (id) => id.toString() === subjectId
      )
    ) {
      return res.status(403).json({
        message: "You are not assigned to this subject.",
      });
    }

    const allowedCategories = [
      "lecture-notes",
      "practical",
      "question-paper",
      "important-questions",
      "syllabus",
      "assignment",
      "reference",
    ];

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        message: "Invalid note category.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF file.",
      });
    }

    // Generate a unique storage path
    const safeFileName = req.file.originalname
      .replace(/[^a-zA-Z0-9._-]/g, "_");

    uploadedPath =
      `${departmentId}/${subjectId}/${Date.now()}-${safeFileName}`;

    // Upload PDF to private Supabase bucket
    const { error: uploadError } =
      await supabase.storage
        .from(BUCKET)
        .upload(uploadedPath, req.file.buffer, {
          contentType: "application/pdf",
          upsert: false,
        });

    if (uploadError) {
      console.error("Supabase Upload Error:", uploadError.message);

      return res.status(500).json({
        message: "PDF upload failed.",
      });
    }

    // Save metadata in MongoDB
    const note = await Note.create({
      userId: req.user._id,
      title: title.trim(),
      description: description.trim(),
      departmentId,
      subjectId,
      semester: Number(semester),
      category,
      pdfFile: uploadedPath,
      originalFileName: req.file.originalname,
      fileSize: req.file.size,
      status: "pending",
    });

    return res.status(201).json({
      message: "PDF uploaded successfully. Waiting for admin approval.",
      note,
    });
  } catch (error) {
    // Remove uploaded PDF if MongoDB save fails
    if (uploadedPath) {
      await supabase.storage
        .from(BUCKET)
        .remove([uploadedPath]);
    }

    console.error("Create Note Error:", error);

    return res.status(500).json({
      message: "Error creating note.",
    });
  }
};


// GET NOTES
exports.getNotes = async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === "student") {
      filter.status = "published";
    } else if (req.user.role === "faculty") {
      filter.userId = req.user._id;
    }

    const notes = await Note.find(filter)
      .populate("departmentId", "name code")
      .populate("subjectId", "name code semester")
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: notes.length,
      notes,
    });
  } catch (error) {
    console.error("Get Notes Error:", error);

    return res.status(500).json({
      message: "Error fetching notes.",
    });
  }
};


// UPDATE NOTE
exports.updateNote = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found.",
      });
    }

    const isAdmin = req.user.role === "admin";
    const isOwner =
      note.userId.toString() === req.user._id.toString();

    if (!isAdmin && !(req.user.role === "faculty" && isOwner)) {
      return res.status(403).json({
        message: "You do not have permission to update this note.",
      });
    }

    // Faculty can edit only their own pending/rejected notes
    if (!isAdmin && !["pending", "rejected"].includes(note.status)) {
      return res.status(403).json({
        message: "You cannot edit a published or archived note.",
      });
    }

    if (title !== undefined) note.title = title.trim();
    if (description !== undefined) {
      note.description = description.trim();
    }

    // Only admin can change publication status
    if (status !== undefined) {
      if (!isAdmin) {
        return res.status(403).json({
          message: "Only admin can change note status.",
        });
      }

      const allowedStatuses = [
        "pending",
        "published",
        "rejected",
        "archived",
      ];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid note status.",
        });
      }

      note.status = status;
      note.reviewedBy = req.user._id;
      note.reviewedAt = new Date();
    }

    await note.save();

    return res.status(200).json({
      message: "Note updated successfully.",
      note,
    });
  } catch (error) {
    console.error("Update Note Error:", error);

    return res.status(500).json({
      message: "Error updating note.",
    });
  }
};


// DELETE NOTE
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found.",
      });
    }

    const isAdmin = req.user.role === "admin";
    const isOwner =
      note.userId.toString() === req.user._id.toString();

    if (!isAdmin && !(req.user.role === "faculty" && isOwner)) {
      return res.status(403).json({
        message: "You do not have permission to delete this note.",
      });
    }

    if (!isAdmin && note.status !== "pending") {
      return res.status(403).json({
        message: "Faculty can delete only pending notes.",
      });
    }

    // Delete PDF from Supabase
    if (note.pdfFile) {
      const { error } = await supabase.storage
        .from(BUCKET)
        .remove([note.pdfFile]);

      if (error) {
        console.error("Supabase Delete Error:", error.message);

        return res.status(500).json({
          message: "Could not delete PDF from storage.",
        });
      }
    }

    await note.deleteOne();

    return res.status(200).json({
      message: "Note deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Note Error:", error);

    return res.status(500).json({
      message: "Error deleting note.",
    });
  }
};

// GET PENDING NOTES - ADMIN ONLY
exports.getPendingNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      status: "pending",
    })
      .populate("departmentId", "name code")
      .populate("subjectId", "name code semester")
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: notes.length,
      notes,
    });
  } catch (error) {
    console.error("Get Pending Notes Error:", error);

    return res.status(500).json({
      message: "Error fetching pending notes.",
    });
  }
};


// ADMIN APPROVE OR REJECT NOTE
exports.reviewNote = async (req, res) => {
  try {
    const { status, reviewComment } = req.body;

    if (!["published", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be published or rejected.",
      });
    }

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found.",
      });
    }

    if (note.status !== "pending") {
      return res.status(400).json({
        message: "Only pending notes can be reviewed.",
      });
    }

    note.status = status;
    note.reviewedBy = req.user._id;
    note.reviewedAt = new Date();

    await note.save();

    return res.status(200).json({
      message:
        status === "published"
          ? "Note published successfully."
          : "Note rejected successfully.",
      note,
    });
  } catch (error) {
    console.error("Review Note Error:", error);

    return res.status(500).json({
      message: "Error reviewing note.",
    });
  }
};

// SECURE PDF VIEW / DOWNLOAD
exports.getNoteFile = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid note ID.",
      });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found.",
      });
    }

    // Students can access published notes only
    if (
      req.user.role === "student" &&
      note.status !== "published"
    ) {
      return res.status(403).json({
        message: "This PDF is not available.",
      });
    }

    // Faculty can access their own uploaded notes only
    if (req.user.role === "faculty") {
      const isOwner =
        note.userId.toString() === req.user._id.toString();

      if (!isOwner) {
        return res.status(403).json({
          message: "You cannot access this PDF.",
        });
      }
    }

    // Admin can access all notes
    if (
      !["admin", "faculty", "student"].includes(req.user.role)
    ) {
      return res.status(403).json({
        message: "Access denied.",
      });
    }

    // Generate temporary signed URL (5 minutes)
    const isDownload = req.query.download === "true";

    const options = isDownload
      ? { download: note.originalFileName || true }
      : {};

    const { data, error } = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(note.pdfFile, 300, options);

    if (error) {
      console.error("Signed URL Error:", error.message);

      return res.status(500).json({
        message: "Unable to generate PDF access URL.",
      });
    }

    return res.status(200).json({
      message: isDownload
        ? "PDF download URL generated successfully."
        : "PDF view URL generated successfully.",
      fileName: note.originalFileName,
      signedUrl: data.signedUrl,
      expiresIn: 300,
    });

  } catch (error) {
    console.error("Get Note File Error:", error);

    return res.status(500).json({
      message: "Error accessing PDF.",
    });
  }
};
