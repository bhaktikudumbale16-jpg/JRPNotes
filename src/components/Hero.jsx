
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">WELCOME TO OUR LEARNING PORTAL</span>
        <h1>Learn Better.<br /><span>Grow Further.</span></h1>
        <p>
          Your academic resource centre for study materials, syllabus,
          practical manuals and previous examination papers.
        </p>
        <div className="hero-actions">
          <Link to="/study-materials" className="btn btn-primary">
            Explore Study Materials
          </Link>
          <Link to="/departments" className="btn btn-outline">
            Explore Departments
          </Link>
        </div>
      </div>
      <div className="hero-image">
        <img src="/images/college-campus.jpg" alt="College campus"
          onError={(e) => { e.currentTarget.style.display = "none"; }} />
      </div>
    </section>
  );
}

export default Hero;
