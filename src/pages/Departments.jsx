import { useEffect, useMemo, useRef, useState } from "react";

import {
  GraduationCap,
  BookOpen,
  ArrowUpRight,
  Layers3
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";
import "./department.css";

function Departments() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Group courses by department
  const departments = useMemo(() => {
    const grouped = courses.reduce((acc, course) => {
      const department = course.department || "Other Programmes";

      if (!acc[department]) {
        acc[department] = [];
      }

      acc[department].push(course);

      return acc;
    }, {});

    return Object.entries(grouped);
  }, []);

  // Scroll reveal animation
  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const totalCourses = courses.length;

  return (
    <main className="departments-page">

      {/* PAGE HEADER */}

      <PageHeader
        title="Departments & Courses"
        subtitle="Discover academic programmes that inspire knowledge, creativity and professional excellence."
      />

      {/* DEPARTMENTS CONTENT */}

      <section
        className={`departments-main ${visible ? "departments-visible" : ""}`}
        ref={sectionRef}
      >

        <div className="departments-container">

          {/* INTRODUCTION */}

          <div className="departments-intro">

            <div className="departments-intro-label">
              <GraduationCap size={19} />
              ACADEMIC EXCELLENCE
            </div>

            <h2>
              Discover Your <span>Academic Path</span>
            </h2>

            <p>
              Explore our academic departments and available
              programmes. Find the right learning opportunity
              to develop your knowledge and professional skills.
            </p>

          </div>

          {/* STATISTICS */}

          <div className="departments-stats">

            <div className="department-stat-card">

              <div className="department-stat-icon">
                <Layers3 size={23} />
              </div>

              <div>
                <strong>{departments.length}</strong>
                <span>Departments</span>
              </div>

            </div>

            <div className="department-stat-card">

              <div className="department-stat-icon">
                <BookOpen size={23} />
              </div>

              <div>
                <strong>{totalCourses}</strong>
                <span>Programmes Listed</span>
              </div>

            </div>

            <div className="department-stat-card">

              <div className="department-stat-icon">
                <GraduationCap size={23} />
              </div>

              <div>
                <strong>Explore</strong>
                <span>Academic Opportunities</span>
              </div>

            </div>

          </div>

          {/* DEPARTMENT GROUPS */}

          <div className="departments-list">

            {departments.map(([department, departmentCourses], index) => (

              <section
                className="departments-group"
                key={department}
                style={{
                  "--department-delay": `${index * 150}ms`
                }}
              >

                {/* DEPARTMENT HEADING */}

                <div className="departments-group-heading">

                  <div className="department-heading-left">

                    <span className="department-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <span className="department-label">
                        ACADEMIC DEPARTMENT
                      </span>

                      <h2>{department}</h2>
                    </div>

                  </div>

                  <span className="department-course-count">
                    {departmentCourses.length}{" "}
                    {departmentCourses.length === 1
                      ? "Programme"
                      : "Programmes"}
                  </span>

                </div>

                {/* COURSE CARDS */}

                <div className="departments-course-grid">

                  {departmentCourses.map((course) => (

                    <div
                      className="department-course-item"
                      key={course.id}
                    >
                      <CourseCard course={course} />
                    </div>

                  ))}

                </div>

              </section>

            ))}

          </div>

          {/* EMPTY STATE */}

          {departments.length === 0 && (

            <div className="departments-empty">

              <BookOpen size={40} />

              <h3>No programmes available</h3>

              <p>
                Academic programmes will appear here once they
                are added to the portal.
              </p>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

export default Departments;