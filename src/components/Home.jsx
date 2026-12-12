
import { Link } from "react-router-dom";

function HomeSection() {
  return (
    <section className="home-section container">
      <div className="section-heading">
        <p className="eyebrow">YOUR ACADEMIC JOURNEY</p>
        <h2>Everything You Need to Learn</h2>
        <p>Find your academic resources in one place.</p>
      </div>

      <div className="quick-grid">
        <Link to="/syllabus-practicals" className="quick-card">
          <h3>Syllabus & Practicals</h3>
          <p>Explore semester-wise academic syllabi and practical resources.</p>
        </Link>
        <Link to="/study-materials" className="quick-card">
          <h3>Study Materials</h3>
          <p>Access subject-wise and unit-wise learning materials.</p>
        </Link>
        <Link to="/previous-papers" className="quick-card">
          <h3>Previous Papers</h3>
          <p>Prepare with previous examination question papers.</p>
        </Link>
      </div>
    </section>
  );
}

export default HomeSection;
