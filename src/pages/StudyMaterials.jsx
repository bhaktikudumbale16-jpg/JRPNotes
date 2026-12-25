
import { useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import ResourceCard from "../components/ResourceCard";

import courses from "../data/courses";
import {
  BookOpen,
  GraduationCap,
  ChevronDown,
  Check,
  Search,
  FileText,
  Library,
  Sparkles,
} from "lucide-react";

// Temporary notes data.
// Connect your backend when it is ready.
const notes = [];

/* =================================
   REUSABLE CUSTOM DROPDOWN
================================= */

function CustomDropdown({
  label,
  value,
  options,
  onChange,
  placeholder,
  icon: Icon,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = options.find(
    (option) => String(option.value) === String(value)
  );

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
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
    <div className="premium-dropdown" ref={dropdownRef}>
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

/* =================================
   STUDY MATERIALS PAGE
================================= */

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

  // Selected course
  const selectedCourse = courses.find(
    (item) => String(item.id) === String(course)
  );

  // Available semesters
  const semesterCount = selectedCourse
    ? selectedCourse.semesters
    : Math.max(...courses.map((item) => item.semesters));

  // Course dropdown options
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

  // Semester dropdown options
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

  // Dynamic banner
  const bannerTitle = selectedCourse
    ? selectedCourse.name
    : "Explore Study Materials";

  const bannerDescription = selectedCourse
    ? `Explore ${selectedCourse.name} subject-wise study materials, unit-wise notes, practical resources and question papers.`
    : "Access academic notes, syllabus, practical manuals and examination resources for all programmes.";

  // Filter notes
  const filtered = notes.filter((note) => {
    const title = note.title || note.subject || "";

    const matchesSearch = title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCourse =
      !course ||
      String(note.courseId || note.course) === String(course);

    const matchesSemester =
      !semester ||
      String(note.semester) === String(semester);

    return matchesSearch && matchesCourse && matchesSemester;
  });

  // Explore selected course
  const handleExplore = () => {
    if (
      selectedCourse &&
      String(selectedCourse.id) === "1" &&
      semester === "5"
    ) {
      navigate("/ty-bca-semester-v");
    } else {
      alert(
        "Please select BCA and Semester 5 to explore TY BCA Semester V notes."
      );
    }
  };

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
              Explore TY BCA Notes
              <span>→</span>
            </button>

          </div>

          <div className="study-banner-decoration">
            <BookOpen size={100} strokeWidth={1} />
            <GraduationCap size={55} strokeWidth={1} />
          </div>
        </div>

        {/* FILTER SECTION */}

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

        <div className="study-results-section">

          <div className="study-results-heading">
            <div>
              <span className="study-small-label">
                YOUR LEARNING LIBRARY
              </span>

              <h2>Available Resources</h2>
            </div>

            <span className="study-resource-count">
              {filtered.length} Resources
            </span>
          </div>

          {filtered.length > 0 ? (
            <div className="resource-list">
              {filtered.map((note) => (
                <ResourceCard
                  key={note._id || note.id}
                  resource={{
                    ...note,
                    fileUrl:
                      note.fileUrl ||
                      note.pdfUrl ||
                      note.file,
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="study-empty-state">

              <div className="study-empty-icon">
                <FileText size={38} />
              </div>

              <span className="study-empty-label">
                RESOURCES COMING SOON
              </span>

              <h3>
                Your Learning Library Is Growing!
              </h3>

              <p>
                Study notes, subject materials and PDF resources
                will be available here soon.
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
