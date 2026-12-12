
import PageHeader from "../components/PageHeader";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";

function Departments() {
  const departments = [...new Set(courses.map((course) => course.department))];

  return (
    <>
      <PageHeader
        title="Departments & Courses"
        subtitle="Explore the academic programmes offered in the portal."
      />

      <section className="container section">
        {departments.map((department) => (
          <div className="department-section" key={department}>
            <h2>{department}</h2>
            <div className="course-grid">
              {courses
                .filter((course) => course.department === department)
                .map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

export default Departments;
