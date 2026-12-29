
import { useState } from "react";
import {
  FileText,
  Download,
  Eye,
  Lock,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { getNoteFile } from "../services/noteService";

function ResourceCard({ resource }) {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isLoggedIn =
    Boolean(localStorage.getItem("token")) &&
    localStorage.getItem("role") === "student";

  const handlePDFAction = async (action) => {
    setError("");

    // Require student login
    if (!isLoggedIn) {
      navigate("/student/login", {
        state: {
          from: "/study-materials",
          message: "Please login to access study materials.",
        },
      });

      return;
    }

    if (!resource?._id) {
      setError("Invalid resource. Please try again.");
      return;
    }

    // Open a new tab immediately for View to avoid popup blocking
    const pdfWindow =
      action === "view"
        ? window.open("about:blank", "_blank")
        : null;

    try {
      setLoading(true);

      // Backend checks student authentication and published status
      const response = await getNoteFile(
        resource._id,
        action === "download"
      );

      if (!response?.signedUrl) {
        throw new Error("PDF access URL not received.");
      }

      if (action === "view") {
        if (pdfWindow) {
          pdfWindow.location.href = response.signedUrl;
        } else {
          throw new Error(
            "Please allow pop-ups to view the PDF."
          );
        }
      } else {
        // Backend signed URL should include download filename
        const link = document.createElement("a");

        link.href = response.signedUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        document.body.appendChild(link);
        link.click();
        link.remove();
      }

    } catch (err) {
      console.error("PDF Access Error:", err);

      if (pdfWindow && !pdfWindow.closed) {
        pdfWindow.close();
      }

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("userId");
        localStorage.removeItem("userName");

        navigate("/student/login", {
          replace: true,
          state: {
            from: "/study-materials",
          },
        });

        return;
      }

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to access PDF."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <article className="resource-card">

      <FileText size={25} />

      <div className="resource-info">

        <h3>{resource.title}</h3>

        <p>
          {resource.subjectId?.name ||
            resource.course ||
            "Academic Resource"}

          {resource.semester
            ? ` · Semester ${resource.semester}`
            : ""}
        </p>

        {error && (
          <small style={{ color: "#c0392b" }}>
            {error}
          </small>
        )}

      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >

        {!isLoggedIn && (
          <Lock
            size={16}
            color="#64748b"
            title="Student login required"
          />
        )}

        <button
          type="button"
          className="download-link"
          onClick={() => handlePDFAction("view")}
          disabled={loading}
          aria-label="View PDF"
          title="View PDF"
        >
          <Eye size={19} />
        </button>

        <button
          type="button"
          className="download-link"
          onClick={() => handlePDFAction("download")}
          disabled={loading}
          aria-label="Download PDF"
          title="Download PDF"
        >
          <Download size={19} />
        </button>

      </div>

      {loading && (
        <span className="resource-loading">
          Please wait...
        </span>
      )}

    </article>
  );
}

export default ResourceCard;
