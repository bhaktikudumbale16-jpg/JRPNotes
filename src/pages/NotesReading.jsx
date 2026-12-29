
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getNotes,
  getNoteFile,
} from "../services/noteService";

function NotesReading() {
  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("all");
  const [activeId, setActiveId] = useState(null);

  const isStudentLoggedIn =
    Boolean(localStorage.getItem("token")) &&
    localStorage.getItem("role") === "student";

  useEffect(() => {
    fetchNotes();
  }, []);

  // Fetch notes
  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getNotes();
      setNotes(data.notes || []);
    } catch (err) {
      console.error("Fetch Notes Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load notes. Please login again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Check student login before PDF access
  const checkStudentLogin = () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "student") {
      navigate("/student/login", {
        state: {
          from: "/study-materials",
          message: "Please login as a student to access PDFs.",
        },
      });

      return false;
    }

    return true;
  };

  // View PDF
  const handleViewPDF = async (id) => {
    if (!checkStudentLogin()) return;

    const pdfWindow = window.open("about:blank", "_blank");

    try {
      setActiveId(id);

      const data = await getNoteFile(id, false);

      if (!data?.signedUrl) {
        throw new Error("PDF URL was not received.");
      }

      if (pdfWindow) {
        pdfWindow.location.href = data.signedUrl;
      } else {
        throw new Error("Please allow pop-ups to view the PDF.");
      }
    } catch (err) {
      console.error("View PDF Error:", err);

      if (pdfWindow && !pdfWindow.closed) {
        pdfWindow.close();
      }

      if (err.response?.status === 401) {
        navigate("/student/login", { replace: true });
        return;
      }

      alert(
        err.response?.data?.message ||
        err.message ||
        "Unable to open PDF."
      );
    } finally {
      setActiveId(null);
    }
  };

  // Download PDF
  const handleDownloadPDF = async (id) => {
    if (!checkStudentLogin()) return;

    try {
      setActiveId(id);

      const data = await getNoteFile(id, true);

      if (!data?.signedUrl) {
        throw new Error("PDF download URL was not received.");
      }

      const link = document.createElement("a");
      link.href = data.signedUrl;
      link.download = data.fileName || "notes.pdf";
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("Download PDF Error:", err);

      if (err.response?.status === 401) {
        navigate("/student/login", { replace: true });
        return;
      }

      alert(
        err.response?.data?.message ||
        err.message ||
        "Unable to download PDF."
      );
    } finally {
      setActiveId(null);
    }
  };

  // Search and semester filter
  const filteredNotes = notes.filter((note) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      note.title?.toLowerCase().includes(searchText) ||
      note.description?.toLowerCase().includes(searchText) ||
      note.subjectId?.name?.toLowerCase().includes(searchText) ||
      note.category?.toLowerCase().includes(searchText);

    const matchesSemester =
      selectedSemester === "all" ||
      String(note.semester) === selectedSemester;

    return matchesSearch && matchesSemester;
  });

  const semesters = [
    ...new Set(notes.map((note) => note.semester)),
  ].sort((a, b) => a - b);

  return (
    <div className="notes-page">
      <style>{`
        .notes-page {
          min-height: 100vh;
          padding: 40px 6%;
          background: #f5f7fb;
          font-family: Arial, sans-serif;
        }

        .notes-header {
          background: linear-gradient(120deg, #123c69, #2368a0);
          color: white;
          padding: 38px;
          border-radius: 18px;
          margin-bottom: 30px;
        }

        .notes-header h1 {
          margin: 0 0 10px;
          font-size: 30px;
        }

        .notes-header p {
          margin: 0;
          color: #e0ecf7;
        }

        .notes-controls {
          display: flex;
          gap: 15px;
          margin-bottom: 25px;
          flex-wrap: wrap;
        }

        .notes-controls input,
        .notes-controls select {
          padding: 13px 16px;
          border: 1px solid #dce2eb;
          border-radius: 9px;
          background: white;
          font-size: 14px;
          outline: none;
        }

        .notes-controls input {
          flex: 1;
          min-width: 220px;
        }

        .notes-controls select {
          min-width: 160px;
        }

        .notes-count {
          color: #64748b;
          margin-bottom: 18px;
          font-size: 14px;
        }

        .notes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 22px;
        }

        .note-card {
          background: white;
          border: 1px solid #e8edf4;
          border-radius: 14px;
          padding: 23px;
          box-shadow: 0 5px 18px rgba(15, 40, 75, 0.05);
          transition: 0.25s;
        }

        .note-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(15, 40, 75, 0.1);
        }

        .pdf-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff0f0;
          color: #dc3545;
          border-radius: 12px;
          font-weight: bold;
          margin-bottom: 17px;
        }

        .note-card h3 {
          color: #183b60;
          font-size: 18px;
          margin: 0 0 10px;
        }

        .note-description {
          color: #64748b;
          font-size: 14px;
          line-height: 1.6;
          min-height: 42px;
        }

        .note-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 17px 0;
        }

        .note-meta span {
          background: #edf4fb;
          color: #315b83;
          padding: 6px 9px;
          border-radius: 6px;
          font-size: 11px;
        }

        .note-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .note-actions button {
          flex: 1;
          padding: 11px 8px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          font-size: 12px;
        }

        .view-btn {
          background: #174b7a;
          color: white;
        }

        .download-btn {
          background: #e8f3ec;
          color: #237344;
        }

        .note-actions button:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .login-message {
          color: #64748b;
          font-size: 12px;
          margin-top: 12px;
        }

        .empty-state {
          background: white;
          padding: 45px 20px;
          text-align: center;
          border-radius: 14px;
          color: #64748b;
        }

        .notes-error {
          color: #b42318;
          background: #fff0ef;
          padding: 15px;
          border-radius: 9px;
          margin-bottom: 20px;
        }

        @media(max-width: 600px) {
          .notes-page {
            padding: 22px 4%;
          }

          .notes-header {
            padding: 25px 20px;
          }

          .notes-header h1 {
            font-size: 24px;
          }
        }
      `}</style>

      <div className="notes-header">
        <h1>Study Materials</h1>
        <p>
          Access your published notes, study materials and PDF resources.
        </p>
      </div>

      <div className="notes-controls">
        <input
          type="text"
          placeholder="Search notes, subjects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          <option value="all">All Semesters</option>

          {semesters.map((semester) => (
            <option key={semester} value={String(semester)}>
              Semester {semester}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="notes-error">{error}</div>}

      <p className="notes-count">
        {loading
          ? "Loading study materials..."
          : `${filteredNotes.length} published notes available`}
      </p>

      {loading ? (
        <div className="empty-state">
          Loading your study materials...
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="empty-state">
          <h3>No notes found</h3>
          <p>Published notes will appear here.</p>
        </div>
      ) : (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <div className="note-card" key={note._id}>
              <div className="pdf-icon">PDF</div>

              <h3>{note.title}</h3>

              <p className="note-description">
                {note.description || "Study material"}
              </p>

              <div className="note-meta">
                <span>
                  {note.subjectId?.name || "Subject"}
                </span>

                <span>Semester {note.semester}</span>

                <span>
                  {note.category?.replaceAll("-", " ")}
                </span>
              </div>

              <div className="note-actions">
                <button
                  type="button"
                  className="view-btn"
                  disabled={!isStudentLoggedIn || activeId === note._id}
                  onClick={() => handleViewPDF(note._id)}
                >
                  {activeId === note._id ? "Please wait..." : "View PDF"}
                </button>

                <button
                  type="button"
                  className="download-btn"
                  disabled={!isStudentLoggedIn || activeId === note._id}
                  onClick={() => handleDownloadPDF(note._id)}
                >
                  {activeId === note._id ? "Please wait..." : "Download"}
                </button>
              </div>

              {!isStudentLoggedIn && (
                <p className="login-message">
                  Please login as a student to access this PDF.
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotesReading;
