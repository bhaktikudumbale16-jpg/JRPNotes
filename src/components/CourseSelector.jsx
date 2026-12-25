import { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  ChevronDown,
  Search,
  Check
} from "lucide-react";

import "./CourseSelector.css";

const courses = [
  "Bachelor of Computer Applications",
  "Fashion Design",
  "B.Sc. Clinical Laboratory Science",
  "B.Sc. Microbiology",
  "M.Sc. Computer Science",
  "M.Sc. Microbiology"
];

function CourseSelector({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef(null);

  const [internalValue, setInternalValue] = useState("");

  const selectedValue = value ?? internalValue;

  const filteredCourses = courses.filter((course) =>
    course.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
      ) {
        setOpen(false);
        setSearch("");
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function selectCourse(course) {
    setInternalValue(course);
    onChange?.(course);
    setOpen(false);
    setSearch("");
  }

  return (
    <div className="premium-course-selector" ref={wrapperRef}>

      <button
        type="button"
        className={`course-selector-trigger ${open ? "is-open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >

        <span className="course-selector-icon">
          <GraduationCap size={22} />
        </span>

        <span className="course-selector-value">
          {selectedValue || "Select Your Course"}
        </span>

        <ChevronDown
          className="course-selector-arrow"
          size={21}
        />

      </button>

      {open && (

        <div className="course-selector-dropdown">

          <div className="course-selector-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />

          </div>

          <div
            className="course-selector-options"
            role="listbox"
          >

            {filteredCourses.length > 0 ? (

              filteredCourses.map((course, index) => (

                <button
                  type="button"
                  role="option"
                  aria-selected={selectedValue === course}
                  className={`course-option ${
                    selectedValue === course ? "selected" : ""
                  }`}
                  key={course}
                  onClick={() => selectCourse(course)}
                  style={{
                    "--option-delay": `${index * 45}ms`
                  }}
                >

                  <span>{course}</span>

                  {selectedValue === course && (
                    <Check size={18} />
                  )}

                </button>

              ))

            ) : (

              <div className="course-no-result">
                No courses found.
              </div>

            )}

          </div>

          <div className="course-selector-footer">
            {filteredCourses.length} PROGRAMMES AVAILABLE
          </div>

        </div>

      )}

    </div>
  );
}

export default CourseSelector;