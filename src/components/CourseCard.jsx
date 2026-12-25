
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  FlaskConical,
  Microscope,
  Shirt,
} from "lucide-react";

const courseIcons = {
  "Bachelor of Computer Applications": Code2,
  "Fashion Design": Shirt,
  "B.Sc. Clinical Laboratory Science": FlaskConical,
  "B.Sc. Microbiology": Microscope,
  "M.Sc. Computer Science": Cpu,
  "M.Sc. Microbiology": Microscope,
};

function CourseCard({ course }) {
  const Icon = courseIcons[course.name] || Code2;

  return (
    <article className="course-card"> 
      <div className="card-icon"><Icon aria-hidden="true" /></div>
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
