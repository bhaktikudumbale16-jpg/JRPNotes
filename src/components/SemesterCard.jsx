
import { Link } from "react-router-dom";

function SemesterCard({ semester, courseId, destination = "/study-materials" }) {
  return (
    <Link
      className="semester-card"
      to={`${destination}?course=${courseId}&semester=${semester}`}
    >
      <span>SEMESTER</span>
      <strong>{semester}</strong>
      <small>View subjects →</small>
    </Link>
  );
}

export default SemesterCard;
