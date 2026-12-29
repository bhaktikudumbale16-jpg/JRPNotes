
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import ResourceCard from "../components/ResourceCard";

import courses from "../data/courses";
import { getNotes } from "../services/noteService";

import {
  BookOpen,
  GraduationCap,
  ChevronDown,
  Check,
  Search,
  FileText,
  Library,
  Sparkles,
  Lock,
} from "lucide-react";

// =================================
// REUSABLE CUSTOM DROPDOWN
// =================================

function CustomDropdown({
  label,
  value,
  options,
  onChange,
  placeholder,
  icon: Icon,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(
    (option) => String(option.value) === String(value)
  );

  useEffect(() => {
    function handleOutsideClick(event) {
      if (!event.target.closest(".premium-dropdown")) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="premium-dropdown">
      <button
        type="button"
        className={`premium-dropdown-trigger ${
          isOpen ? "dropdown-active" : ""
        }`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="premium-dropdown-left">
          <span className="premium-dropdown-icon">
            <Icon size={21} />
          </span>

          <span className="premium-dropdown-labels">
            <span className="premium-dropdown-label">
              {label}
            </span>

            <strong>
              {selectedOption
                ? selectedOption.label
                : placeholder}
            </strong>
          </span>
        </span>

        <ChevronDown
          className={`premium-dropdown-chevron ${
            isOpen ? "rotate-chevron" : ""
          }`}
          size={20}
        />
      </button>

      {isOpen && (
        <div className="premium-dropdown-menu" role="listbox">
          {options.map((option) => {
            const isSelected =
              String(option.value) === String(value);

            return (
              <button
                type="button"
                key={option.value || "all"}
                className={`premium-dropdown-option ${
                  isSelected ? "option-selected" : ""
                }`}
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
              >
                <span className="premium-option-content">
                  <strong>{option.label}</strong>

                  {option.description && (
                    <small>{option.description}</small>
                  )}
                </span>

                {isSelected && (
                  <Check size={19} className="option-check" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// =================================
// STUDY MATERIALS PAGE
// =================================

function StudyMaterials() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(
    params.get("course") || ""
  );

  const [semester, setSemester] = useState(
    params.get("semester") || ""
  );

  const [search, setSearch] = useState("");

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isStudentLoggedIn =
    Boolean(localStorage.getItem("token")) &&
    localStorage.getItem("role") === "student";

  // =================================
  // FETCH PUBLISHED NOTES
  // =================================

  useEffect(() => {
    let isMounted = true;

    const fetchPublishedNotes = async () => {
      if (!isStudentLoggedIn) {
        setNotes([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await getNotes();

        if (isMounted) {
          setNotes(response.notes || []);
        }
      } catch (err) {
        console.error("Study Materials Error:", err);

        if (isMounted) {
          if (err.response?.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            localStorage.removeItem("userId");
            localStorage.removeItem("userName");
          }

          setError(
            err.response?.data?.message ||
            "Unable to load study materials."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchPublishedNotes();

    return () => {
      isMounted = false;
    };
  }, [isStudentLoggedIn]);

  // =================================
  // COURSE AND SEMESTER OPTIONS
  // =================================

  const selectedCourse = courses.find(
    (item) => String(item.id) === String(course)
  );

  const semesterCount = selectedCourse
    ? selectedCourse.semesters
    : Math.max(0, ...courses.map((item) => item.semesters));

  const courseOptions = [
    {
      value: "",
      label: "All Courses",
      description: "Browse all academic programmes",
    },
    ...courses.map((item) => ({
      value: String(item.id),
      label: item.name,
      description: `${item.semesters} Semesters`,
    })),
  ];

  const semesterOptions = [
    {
      value: "",
      label: "All Semesters",
      description: "Browse all semesters",
    },
    ...Array.from(
      { length: semesterCount },
      (_, index) => ({
        value: String(index + 1),
        label: `Semester ${index + 1}`,
        description: `Academic semester ${index + 1}`,
      })
    ),
  ];

  // =================================
  // BANNER CONTENT
  // =================================

  const bannerTitle = selectedCourse
    ? selectedCourse.name
    : "Explore Study Materials";

  const bannerDescription = selectedCourse
    ? `Explore ${selectedCourse.name} subject-wise study materials, unit-wise notes, practical resources and question papers.`
    : "Access academic notes, syllabus, practical manuals and examination resources for all programmes.";

  // =================================
  // FILTER NOTES
  // =================================

  const filtered = useMemo(() => {
    return notes.filter((note) => {
      const title = note.title || "";
      const subjectName = note.subjectId?.name || "";
      const departmentName = note.departmentId?.name || "";

      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        title.toLowerCase().includes(searchText) ||
        subjectName.toLowerCase().includes(searchText) ||
        departmentName.toLowerCase().includes(searchText) ||
        (note.category || "").toLowerCase().includes(searchText);

      const courseName = selectedCourse?.name || "";

      const matchesCourse =
        !course ||
        departmentName.toLowerCase().trim() ===
          courseName.toLowerCase().trim();

      const matchesSemester =
        !semester ||
        String(note.semester) === String(semester);

      return (
        matchesSearch &&
        matchesCourse &&
        matchesSemester &&
        note.status === "published"
      );
    });
  }, [notes, search, course, semester, selectedCourse]);

  // =================================
  // EXPLORE NOTES
  // =================================

  const handleExplore = () => {
    document
      .getElementById("study-resources")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  // =================================
  // STUDENT LOGIN
  // =================================

  const handleStudentLogin = () => {
    const query = new URLSearchParams();

    if (course) query.set("course", course);
    if (semester) query.set("semester", semester);

    const returnPath = `/study-materials${
      query.toString() ? `?${query.toString()}` : ""
    }`;

    navigate("/student/login", {
      state: {
        from: returnPath,
      },
    });
  };

  // =================================
  // UI
  // =================================

  return (
    <main className="study-materials-page">

      <PageHeader
        title="Study Materials"
        subtitle="Discover academic resources and learning materials for your course."
      />

      <section className="container section">

        {/* FEATURE BANNER */}

        <div className="study-feature-banner">
          <div className="study-banner-content">

            <span className="study-banner-label">
              <Sparkles size={15} />
              ACADEMIC RESOURCE CENTRE
            </span>

            <h2>{bannerTitle}</h2>

            <p>{bannerDescription}</p>

            <button
              type="button"
              className="study-banner-button"
              onClick={handleExplore}
            >
              Explore Notes
              <span>→</span>
            </button>

          </div>

          <div className="study-banner-decoration">
            <BookOpen size={100} strokeWidth={1} />
            <GraduationCap size={55} strokeWidth={1} />
          </div>
        </div>

        {/* COURSE AND SEMESTER FILTERS */}

        <div className="study-filter-section">

          <div className="study-filter-heading">
            <div>
              <span className="study-small-label">
                FIND YOUR RESOURCES
              </span>

              <h2>Select Your Course</h2>

              <p>
                Choose a programme and semester to explore
                available study materials.
              </p>
            </div>

            <div className="study-filter-icon">
              <Library size={27} />
            </div>
          </div>

          <div className="study-filter-grid">

            <CustomDropdown
              label="ACADEMIC PROGRAMME"
              value={course}
              options={courseOptions}
              placeholder="Select Course"
              icon={GraduationCap}
              onChange={(value) => {
                setCourse(value);
                setSemester("");
              }}
            />

            <CustomDropdown
              label="ACADEMIC YEAR"
              value={semester}
              options={semesterOptions}
              placeholder="Select Semester"
              icon={BookOpen}
              onChange={setSemester}
            />

            <div className="study-search-wrapper">
              <label>SEARCH RESOURCES</label>

              <div className="study-search-box">
                <Search size={20} />

                <SearchBar
                  value={search}
                  onChange={setSearch}
                />
              </div>
            </div>

          </div>

          <div className="study-selection-info">
            <span>
              <Check size={15} />
              {selectedCourse
                ? selectedCourse.name
                : "All Courses"}
            </span>

            <span>
              <BookOpen size={15} />
              {semester
                ? `Semester ${semester}`
                : "All Semesters"}
            </span>
          </div>

        </div>

        {/* RESOURCE RESULTS */}

        <div
          className="study-results-section"
          id="study-resources"
        >

          <div className="study-results-heading">
            <div>
              <span className="study-small-label">
                YOUR LEARNING LIBRARY
              </span>

              <h2>Available Resources</h2>
            </div>

            <span className="study-resource-count">
              {isStudentLoggedIn
                ? `${filtered.length} Resources`
                : "Student Login Required"}
            </span>
          </div>

          {/* LOGIN REQUIRED */}

          {!isStudentLoggedIn ? (
            <div className="study-empty-state">

              <div className="study-empty-icon">
                <Lock size={38} />
              </div>

              <span className="study-empty-label">
                STUDENT AUTHENTICATION REQUIRED
              </span>

              <h3>Login to Access Study Materials</h3>

              <p>
                Select your course and semester above.
                Login with your student account to view
                and download published PDF notes.
              </p>

              <button
                type="button"
                className="study-banner-button"
                onClick={handleStudentLogin}
              >
                Student Login →
              </button>

            </div>
          ) : loading ? (
            <div className="study-empty-state">
              <h3>Loading Study Materials...</h3>
              <p>
                Please wait while we fetch published notes.
              </p>
            </div>
          ) : error ? (
            <div className="study-empty-state">
              <h3>Unable to Load Resources</h3>
              <p>{error}</p>

              <button
                type="button"
                className="study-reset-button"
                onClick={() => window.location.reload()}
              >
                Try Again
              </button>
            </div>
          ) : filtered.length > 0 ? (
            <div className="resource-list">
              {filtered.map((note) => (
                <ResourceCard
                  key={note._id}
                  resource={note}
                />
              ))}
            </div>
          ) : (
            <div className="study-empty-state">

              <div className="study-empty-icon">
                <FileText size={38} />
              </div>

              <span className="study-empty-label">
                NO PUBLISHED RESOURCES
              </span>

              <h3>Your Learning Library Is Growing!</h3>

              <p>
                No published notes are currently available
                for this course or semester.
                Please check back for updates.
              </p>

              <button
                type="button"
                className="study-reset-button"
                onClick={() => {
                  setCourse("");
                  setSemester("");
                  setSearch("");
                }}
              >
                Reset Filters
              </button>

            </div>
          )}

        </div>

      </section>
    </main>
  );
}

export default StudyMaterials;
