const Note = require("../models/Note");
const fs = require("fs");

// --------------------- CREATE NOTE WITH PDF ---------------------
exports.createNote = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const note = await Note.create({
      userId: req.user,
      title,
      description,
      status,
      pdfFile: req.file ? req.file.path : null   // ADD PDF SAVE
    });

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: "Error creating note" });
  }
};

// --------------------- GET NOTES ---------------------
exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: "Error fetching notes" });
  }
};

// --------------------- UPDATE NOTE (with optional new PDF) ---------------------
exports.updateNote = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const existingNote = await Note.findOne({
      _id: req.params.id,
      userId: req.user
    });

    if (!existingNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    // If new PDF uploaded, delete old one
    if (req.file && existingNote.pdfFile) {
      fs.unlink(existingNote.pdfFile, (err) => {
        if (err) console.log("Old PDF delete error:", err);
      });
    }

    const updatedNote = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.user },
      {
        title,
        description,
        status,
        pdfFile: req.file ? req.file.path : existingNote.pdfFile  // keep old or save new
      },
      { new: true }
    );

    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: "Error updating note" });
  }
};

// --------------------- DELETE NOTE (PDF also deleted) ---------------------
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user
    });

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    // Delete PDF file if exists
    if (note.pdfFile) {
      fs.unlink(note.pdfFile, (err) => {
        if (err) console.log("PDF delete error:", err);
      });
    }

    await note.deleteOne();

    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting note" });
  }
};
