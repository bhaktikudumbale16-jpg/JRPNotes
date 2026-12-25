// import { useState } from "react";
// import PageHeader from "../components/PageHeader";
// import SemesterCard from "../components/SemesterCard";
// import courses from "../data/courses";

// function SyllabusPracticals() {
//   const [selectedCourse, setSelectedCourse] = useState(courses[0].id);
//   const course = courses.find((item) => item.id === Number(selectedCourse));

//   return (
//     <>
//       <PageHeader
//         title="Syllabus & Practicals"
//         subtitle="Browse course-wise and semester-wise academic resources."
//       />

//       <section className="container section">
//         <label className="field-label" htmlFor="syllabus-course">
//           Select Course
//         </label>
//         <select
//           id="syllabus-course"
//           className="form-select"
//           value={selectedCourse}
//           onChange={(e) => setSelectedCourse(e.target.value)}
//         >
//           {courses.map((item) => (
//             <option key={item.id} value={item.id}>{item.name}</option>
//           ))}
//         </select>

//         {course && (
//           <>
//             <h2 className="subheading">{course.name}</h2>
//             <div className="semester-grid">
//               {Array.from({ length: course.semesters }, (_, index) => (
//                 <SemesterCard
//                   key={index + 1}
//                   semester={index + 1}
//                   courseId={course.id}
//                   destination="/study-materials"
//                 />
//               ))}
//             </div>
//           </>
//         )}
//       </section>
//     </>
//   );
// }

// export default SyllabusPracticals;

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, GraduationCap } from "lucide-react";
import SemesterCard from "../components/SemesterCard";
import courses from "../data/courses";

const styles = `
.course-dd { position: relative; width: 100%; max-width: 460px; margin-bottom: 32px; }

.course-dd__trigger {
  display: flex; align-items: center; gap: 14px; width: 100%;
  padding: 14px 18px; background: #fff; border: 1px solid #e6e1d6;
  border-radius: 14px; font: inherit; text-align: left; cursor: pointer; color: #0f2a43;
}
.course-dd__trigger:hover, .course-dd__trigger.is-open { border-color: #b08d4f; }
.course-dd__trigger:focus-visible { outline: 3px solid rgba(176, 141, 79, .35); outline-offset: 2px; }

.course-dd__icon {
  display: grid; place-items: center; flex-shrink: 0; width: 48px; height: 48px;
  border-radius: 10px; background: #f7f5ef; color: #b08d4f;
}
.course-dd__text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.course-dd__label {
  font-size: 11px; font-weight: 600; letter-spacing: .08em;
  text-transform: uppercase; color: #7b8794;
}
.course-dd__value { font-weight: 700; }
.course-dd__chevron { flex-shrink: 0; color: #b08d4f; transition: transform .2s; }
.is-open .course-dd__chevron { transform: rotate(180deg); }

.course-dd__list {
  position: absolute; z-index: 20; top: calc(100% + 10px); left: 0; right: 0;
  max-height: 340px; overflow-y: auto; margin: 0; padding: 8px; list-style: none;
  background: #fff; border: 1px solid #e6e1d6; border-radius: 14px;
  box-shadow: 0 16px 40px rgba(15, 42, 67, .14);
}
.course-dd__option {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 14px; border-radius: 10px; cursor: pointer; color: #0f2a43;
}
.course-dd__option span { display: flex; flex-direction: column; gap: 4px; }
.course-dd__option small { color: #7b8794; font-size: 12px; }
.course-dd__option svg { flex-shrink: 0; color: #b08d4f; }
.course-dd__option.is-active { background: #f7f5ef; }
.course-dd__option[aria-selected="true"] { background: #f3ecdf; }
.sp-hero { text-align: center; padding: 56px 20px 48px; background: #fff; }
.sp-eyebrow { margin: 0 0 12px; color: #c9a35c; font-size: 12px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; }
.sp-hero h1 { margin: 0 0 12px; font-family: "Playfair Display", Georgia, serif; font-size: clamp(32px, 5vw, 46px); color: #0f2a43; }
.sp-hero h1 span { color: #c9a35c; }
.sp-hero > p:last-child { margin: 0; color: #6b7787; }

.sp-body { background: #f7f8fc; padding: 48px 20px 72px; }
.sp-wrap { max-width: 1140px; margin: 0 auto; }

.sp-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 32px; }
.sp-toolbar .course-dd { margin: 0; }
.sp-toolbar h2 { margin: 0 0 4px; font-family: "Playfair Display", Georgia, serif; font-size: 24px; color: #0f2a43; }
.sp-toolbar p { margin: 0; color: #6b7787; font-size: 14px; }

.sp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 20px; }
.sp-body .sp-grid > * {
  display: flex; flex-direction: column; align-items: flex-start; gap: 8px;
  padding: 26px; background: #fff; border: 1px solid #eceef3; border-radius: 16px;
  box-shadow: 0 8px 24px rgba(15, 42, 67, .05); text-decoration: none; color: #0f2a43;
  transition: border-color .2s, box-shadow .2s;
}
.sp-body .sp-grid > *:hover, .sp-body .sp-grid > *:focus-visible { border-color: #c9a35c; box-shadow: 0 12px 30px rgba(15, 42, 67, .1); }
.sp-body .sp-grid > * > :first-child { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #a8895a; }
.sp-body .sp-grid > * > :nth-child(2) { font-family: "Playfair Display", Georgia, serif; font-size: 40px; line-height: 1.1; }
.sp-body .sp-grid > * > :last-child:nth-child(3) { align-self: stretch; margin-top: 12px; padding-top: 16px; border-top: 1px solid #eceef3; font-size: 14px; font-weight: 700; color: #a8895a; }
`;

function CourseDropdown({ courses, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const selectedIndex = Math.max(
    courses.findIndex((c) => c.id === value),
    0,
  );
  const selected = courses[selectedIndex];

  useEffect(() => {
    const closeOutside = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => {
    setActive(selectedIndex);
    setOpen(true);
  };

  const choose = (course) => {
    onChange(course.id);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape" || e.key === "Tab") return setOpen(false);
    if (!["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) return;
    e.preventDefault();
    if (!open) return openList();
    if (e.key === "ArrowDown") setActive((i) => Math.min(i + 1, courses.length - 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(i - 1, 0));
    else choose(courses[active]);
  };

  return (
    <div className="course-dd" ref={rootRef}>
      <style>{styles}</style>
      <button
        type="button"
        className={`course-dd__trigger${open ? " is-open" : ""}`}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="course-listbox"
        aria-activedescendant={open ? `course-option-${courses[active].id}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
      >
        <span className="course-dd__icon">
          <GraduationCap size={22} />
        </span>
        <span className="course-dd__text">
          <span className="course-dd__label">Course</span>
          <span className="course-dd__value">{selected?.name}</span>
        </span>
        <ChevronDown className="course-dd__chevron" size={20} />
      </button>

      {open && (
        <ul className="course-dd__list" id="course-listbox" role="listbox" ref={listRef}>
          {courses.map((course, index) => (
            <li
              key={course.id}
              id={`course-option-${course.id}`}
              role="option"
              aria-selected={course.id === value}
              className={`course-dd__option${index === active ? " is-active" : ""}`}
              onMouseEnter={() => setActive(index)}
              onClick={() => choose(course)}
            >
              <span>
                <strong>{course.name}</strong>
                <small>{course.semesters} semesters</small>
              </span>
              {course.id === value && <Check size={18} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SyllabusPracticals() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0].id);
  const course = courses.find((item) => item.id === selectedCourse);

  return (
    <>
      <header className="sp-hero">
        <p className="sp-eyebrow">Student Learning Portal</p>
        <h1>
          Syllabus &amp; <span>Practicals</span>
        </h1>
        <p>Browse course-wise and semester-wise academic resources.</p>
      </header>

      <section className="sp-body">
        <div className="sp-wrap">
          <div className="sp-toolbar">
            {course && (
              <div>
                <h2>{course.name}</h2>
                <p>
                  {course.semesters / 2} years, {course.semesters} semesters
                </p>
              </div>
            )}
            <CourseDropdown courses={courses} value={selectedCourse} onChange={setSelectedCourse} />
          </div>

          {course && (
            <div className="sp-grid">
              {Array.from({ length: course.semesters }, (_, index) => (
                <SemesterCard key={`${course.id}-${index + 1}`} semester={index + 1} courseId={course.id} destination="/study-materials" />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default SyllabusPracticals;
