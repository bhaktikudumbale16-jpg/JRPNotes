
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "../components/PageHeader";

const galleryItems = [
  {
    id: 1,
    title: "College Campus",
    image: "/images/college-campus.jpg",
  },
  {
    id: 2,
    title: "College Activities",
    image: "/images/gallery/event-1.jpg",
  },
  {
    id: 3,
    title: "Student Events",
    image: "/images/gallery/event-2.jpg",
  },
];

function Gallery({ preview = false }) {
  return (
    <>
      {!preview && (
        <PageHeader
          title="College Gallery"
          subtitle="Memories, activities and special moments from our college."
        />
      )}

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">CAMPUS LIFE</p>
            <h2>Life at Our College</h2>
            <p>
              Explore photographs of our college activities,
              celebrations and special events.
            </p>
          </div>

          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <figure className={`gallery-item gallery-item-${item.id}`} key={item.id}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>

          {preview && (
            <div className="gallery-more">
              <Link to="/gallery" className="btn btn-primary">
                Explore Full Gallery <ArrowRight size={17} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Gallery;
