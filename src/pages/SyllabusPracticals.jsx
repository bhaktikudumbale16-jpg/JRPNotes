
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import SemesterCard from "../components/SemesterCard";
import courses from "../data/courses";

function SyllabusPracticals() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0].id);
  const course = courses.find((item) => item.id === Number(selectedCourse));

  return (
    <>
      <PageHeader
        title="Syllabus & Practicals"
        subtitle="Browse course-wise and semester-wise academic resources."
      />

      <section className="container section">
        <label className="field-label" htmlFor="syllabus-course">
          Select Course
        </label>
        <select
          id="syllabus-course"
          className="form-select"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
        >
          {courses.map((item) => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>

        {course && (
          <>
            <h2 className="subheading">{course.name}</h2>
            <div className="semester-grid">
              {Array.from({ length: course.semesters }, (_, index) => (
                <SemesterCard
                  key={index + 1}
                  semester={index + 1}
                  courseId={course.id}
                  destination="/study-materials"
                />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}

export default SyllabusPracticals;
