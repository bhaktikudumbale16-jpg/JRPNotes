
import { Link } from "react-router-dom";
import {
  BookOpen,
  FileText,
  ClipboardList,
  ArrowUpRight
} from "lucide-react";

const resources = [
  {
    title: "Syllabus & Practicals",
    description:
      "Explore semester-wise academic syllabi and practical resources.",
    link: "/syllabus-practicals",
    icon: ClipboardList,
    number: "01"
  },
  {
    title: "Study Materials",
    description:
      "Access subject-wise notes, unit-wise materials and learning resources.",
    link: "/study-materials",
    icon: BookOpen,
    number: "02"
  },
  {
    title: "Previous Papers",
    description:
      "Prepare confidently with previous examination question papers.",
    link: "/previous-papers",
    icon: FileText,
    number: "03"
  }
];

function HomeSection() {
  return (
    <section className="home-resources section">
      <div className="container">

        <div className="home-section-heading">
          <span className="home-eyebrow">
            YOUR ACADEMIC JOURNEY
          </span>

          <h2>
            Everything You Need <span>to Learn</span>
          </h2>

          <p>
            Your academic resources, learning materials and
            examination preparation tools — all in one place.
          </p>
        </div>

        <div className="home-resource-grid">
          {resources.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.link}
                className="home-resource-card"
                key={item.number}
              >
                <div className="resource-card-top">
                  <span className="resource-number">
                    {item.number}
                  </span>

                  <span className="resource-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="resource-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <div className="resource-card-bottom">
                  <span>Explore Resources</span>
                  <ArrowUpRight size={19} />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default HomeSection;
