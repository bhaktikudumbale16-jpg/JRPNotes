
import { Link } from "react-router-dom";
import { BookOpen, ArrowUpRight } from "lucide-react";

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <div className="card-icon"><BookOpen /></div>
      <span className="eyebrow">{course.department}</span>
      <h3>{course.name}</h3>
      <p>{course.duration} Years · {course.semesters} Semesters</p>
      <Link to={`/study-materials?course=${course.id}`} className="text-link">
        Explore course <ArrowUpRight size={16} />
      </Link>
    </article>
  );
}

export default CourseCard;
