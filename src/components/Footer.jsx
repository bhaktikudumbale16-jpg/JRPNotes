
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
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/departments">Departments</Link></li>
            <li><Link to="/study-materials">Study Materials</Link></li>
            <li><Link to="/previous-papers">Previous Papers</Link></li>
          </ul>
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
