
import { BookOpen } from "lucide-react";

function SubjectCard({ subject, code }) {
  return (
    <article className="subject-card">
      <BookOpen size={22} />
      <div>
        <h3>{subject}</h3>
        {code && <p>Subject code: {code}</p>}
      </div>
    </article>
  );
}

export default SubjectCard;
