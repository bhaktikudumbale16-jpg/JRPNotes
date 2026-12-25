
import { useEffect, useMemo, useState } from "react";
import {
  GraduationCap,
  CalendarDays,
  Search,
  ChevronDown,
  Check,
  RotateCcw,
  FileText,
  ArrowRight,
  BookOpen,
  Download,
  AlertCircle,
} from "lucide-react";

import ResourceCard from "../components/ResourceCard";
import Loading from "../components/Loading";
import courses from "../data/courses";
import { getNotes } from "../services/noteService";

const currentYear = new Date().getFullYear();

const years = Array.from(
  { length: 10 },
  (_, index) => String(currentYear - index)
);

function FilterDropdown({
  label,
  value,
  options,
  icon: Icon,
  isOpen,
  onToggle,
  onSelect,
}) {
  return (
    <div className="exam-filter">
      <button
        type="button"
        className={`exam-filter-button ${isOpen ? "is-open" : ""}`}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="exam-filter-icon">
          <Icon size={19} />
        </span>

        <span className="exam-filter-copy">
          <small>{label}</small>
          <strong>{value}</strong>
        </span>

        <ChevronDown
          size={17}
          className={isOpen ? "exam-chevron-up" : ""}
        />
      </button>

      {isOpen && (
        <div className="exam-filter-menu">
          {options.map((option) => (
            <button
              type="button"
              key={option.value}
              className={`exam-filter-option ${
                value === option.label ? "active" : ""
              }`}
              onClick={() => onSelect(option)}
            >
              <span>{option.label}</span>
              {value === option.label && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PreviousPapers() {
  const [papers, setPapers] = useState([]);
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [openFilter, setOpenFilter] = useState("");

  useEffect(() => {
    let active = true;

    getNotes()
      .then((data) => {
        if (!active) return;

        const items = Array.isArray(data)
          ? data
          : Array.isArray(data?.notes)
            ? data.notes
            : [];

        const questionPapers = items.filter((item) =>
          String(item.type || item.category || "")
            .toLowerCase()
            .includes("paper")
        );

        setPapers(questionPapers);
        setError(false);
      })
      .catch((err) => {
        console.error("Previous papers API error:", err);

        if (active) {
          setPapers([]);
          setError(true);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const courseOptions = [
    { value: "", label: "All Courses" },
    ...courses.map((item) => ({
      value: String(item.id),
      label: item.shortName,
    })),
  ];

  const yearOptions = [
    { value: "", label: "All Years" },
    ...years.map((item) => ({
      value: item,
      label: item,
    })),
  ];

  const selectedCourse =
    courseOptions.find((item) => item.value === course)?.label ||
    "All Courses";

  const selectedYear =
    yearOptions.find((item) => item.value === year)?.label ||
    "All Years";

  const filteredPapers = useMemo(() => {
    return papers.filter((paper) => {
      const title = String(paper.title || paper.subject || "");
      const paperCourse = String(paper.courseId || paper.course || "");
      const paperYear = String(paper.year || "");

      const matchesCourse =
        !course || paperCourse === course;

      const matchesYear =
        !year || paperYear === year;

      const matchesSearch = title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchesCourse && matchesYear && matchesSearch;
    });
  }, [papers, course, year, search]);

  const clearFilters = () => {
    setCourse("");
    setYear("");
    setSearch("");
    setOpenFilter("");
  };

  const hasFilters = course || year || search;

  return (
    <main className="exam-page">

      {/* VIDEO HERO SECTION */}
      <section className="exam-hero">

        <video
          className="exam-background-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source
            src="/college-drone-video.mp4"
            type="video/mp4"
          />
        </video>

        <div className="exam-video-overlay" />
        <div className="exam-hero-noise" />

        <div className="exam-hero-inner">

          <div className="exam-hero-content">
            <div className="exam-kicker">
              <span>✦</span>
              THE EXAMINATION ARCHIVE
            </div>

            <h1>
              Practice Today.
              <br />
              <span>Perform Better.</span>
            </h1>

            <p>
              Explore previous examination question papers,
              strengthen your preparation and approach every
              examination with confidence.
            </p>

            <a href="#exam-library" className="exam-hero-link">
              Explore Question Papers
              <ArrowRight size={17} />
            </a>

            <div className="exam-hero-meta">
              <span>ACADEMIC RESOURCES</span>
              <i />
              <span>EXAM PREPARATION</span>
              <i />
              <span>STUDENT LEARNING</span>
            </div>
          </div>

          {/* ANIMATED PAPER ILLUSTRATION */}
          <div className="exam-visual">

            <div className="exam-orbit" />
            <div className="exam-orbit orbit-two" />

            <div className="exam-paper-illustration">
              <div className="exam-paper-top">
                <span>MAHILA B.C.A.</span>
                <GraduationCap size={21} />
              </div>

              <div className="exam-paper-title">
                QUESTION
                <br />
                PAPER
              </div>

              <div className="exam-paper-line long" />
              <div className="exam-paper-line" />
              <div className="exam-paper-line medium" />

              <div className="exam-paper-stamp">
                <FileText size={13} />
                EXAM ARCHIVE
              </div>
            </div>

            <div className="exam-floating-tag tag-top">
              <BookOpen size={17} />
              Previous Papers
            </div>

            <div className="exam-floating-tag tag-bottom">
              <Download size={17} />
              Learn. Practice. Improve.
            </div>

          </div>
        </div>

        <div className="exam-hero-bottom">
          <span>JEEVAN REKHA PRATISHTHAN'S</span>
          <span>MAHILA B.C.A. MAHAVIDYALAYA · LATUR</span>
        </div>
      </section>

      {/* EXAMINATION LIBRARY */}
      <section
        className="exam-library container"
        id="exam-library"
      >

        <div className="exam-library-heading">
          <div>
            <div className="exam-section-label">
              <span>✦</span>
              YOUR EXAMINATION LIBRARY
            </div>

            <h2>Find Your Question Papers</h2>

            <p>
              Select your academic programme and examination
              year to discover relevant papers.
            </p>
          </div>

          <div className="exam-library-mark">
            <FileText size={27} />
          </div>
        </div>

        {/* CUSTOM FILTER TOOLBAR */}
        <div
          className="exam-toolbar"
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpenFilter("");
          }}
        >

          <FilterDropdown
            label="ACADEMIC PROGRAMME"
            value={selectedCourse}
            options={courseOptions}
            icon={GraduationCap}
            isOpen={openFilter === "course"}
            onToggle={() =>
              setOpenFilter(
                openFilter === "course" ? "" : "course"
              )
            }
            onSelect={(option) => {
              setCourse(option.value);
              setOpenFilter("");
            }}
          />

          <div className="exam-toolbar-divider" />

          <FilterDropdown
            label="EXAMINATION YEAR"
            value={selectedYear}
            options={yearOptions}
            icon={CalendarDays}
            isOpen={openFilter === "year"}
            onToggle={() =>
              setOpenFilter(
                openFilter === "year" ? "" : "year"
              )
            }
            onSelect={(option) => {
              setYear(option.value);
              setOpenFilter("");
            }}
          />

          <div className="exam-toolbar-divider" />

          <div className="exam-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search by subject or paper name..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search question papers"
            />
          </div>

          <button
            type="button"
            className="exam-reset"
            onClick={clearFilters}
            title="Clear all filters"
            aria-label="Clear all filters"
          >
            <RotateCcw size={17} />
          </button>

        </div>

        {/* ACTIVE FILTERS */}
        {hasFilters && (
          <div className="exam-active-filters">
            <span>ACTIVE FILTERS</span>

            {course && (
              <button onClick={() => setCourse("")}>
                {selectedCourse} ×
              </button>
            )}

            {year && (
              <button onClick={() => setYear("")}>
                {selectedYear} ×
              </button>
            )}

            {search && (
              <button onClick={() => setSearch("")}>
                Search: {search} ×
              </button>
            )}

            <button
              className="exam-clear-text"
              onClick={clearFilters}
            >
              Clear all
            </button>
          </div>
        )}

        {/* RESULTS */}
        <div className="exam-results">

          <div className="exam-results-heading">
            <div>
              <div className="exam-section-label">
                AVAILABLE RESOURCES
              </div>

              <h2>Question Paper Collection</h2>
            </div>

            {!loading && !error && (
              <div className="exam-total">
                {filteredPapers.length}
                <small> PAPERS</small>
              </div>
            )}
          </div>

          {loading ? (
            <div className="exam-state">
              <Loading />
              <p>Loading examination papers...</p>
            </div>
          ) : error ? (
            <div className="exam-state exam-error">
              <div className="exam-state-icon">
                <AlertCircle size={30} />
              </div>

              <h3>Unable to Load Papers</h3>

              <p>
                We couldn't connect to the question paper service.
                Please check your connection and try again.
              </p>

              <button
                className="exam-retry"
                onClick={() => window.location.reload()}
              >
                <RotateCcw size={15} />
                Try Again
              </button>
            </div>
          ) : filteredPapers.length > 0 ? (
            <div className="resource-list">
              {filteredPapers.map((paper) => (
                <ResourceCard
                  key={paper._id || paper.id}
                  resource={{
                    ...paper,
                    fileUrl:
                      paper.fileUrl ||
                      paper.pdfUrl ||
                      paper.file,
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="exam-state">
              <div className="exam-empty-art">
                <FileText size={34} />
                <span />
              </div>

              <h3>
                {hasFilters
                  ? "No Matching Papers Found"
                  : "Question Papers Coming Soon"}
              </h3>

              <p>
                {hasFilters
                  ? "We couldn't find papers matching your selected filters. Try changing your course, year or search."
                  : "Previous examination papers will be published here as they become available."}
              </p>

              {hasFilters && (
                <button
                  className="exam-reset-large"
                  onClick={clearFilters}
                >
                  <RotateCcw size={15} />
                  Clear Filters
                </button>
              )}
            </div>
          )}

        </div>
      </section>
    </main>
  );
}

export default PreviousPapers;
