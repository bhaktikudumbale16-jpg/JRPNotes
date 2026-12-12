
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <h3>Mahila B.C.A. Mahavidyalaya</h3>
          <p>Student Notes & Learning Portal</p>
          <p>Jeevan Rekha Pratishthan, Latur</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/departments">Departments</Link>
          <Link to="/study-materials">Study Materials</Link>
          <Link to="/previous-papers">Previous Papers</Link>
        </div>

        <div>
          <h4>Learning Portal</h4>
          <p>Access course resources, syllabus, practicals and previous papers.</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Mahila B.C.A. Mahavidyalaya. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
