
import PageHeader from "../components/PageHeader";

function AboutCollege() {
  return (
    <>
      <PageHeader
        title="About Our College"
        subtitle="Learn about our institution and its educational vision."
      />

      <section className="container section about-content">
        <p className="eyebrow">ABOUT THE INSTITUTION</p>
        <h2>Jeevan Rekha Pratishthan’s Mahila B.C.A. Mahavidyalaya</h2>
        <p>
          Mahila B.C.A. Mahavidyalaya, Latur, is an institution focused on
          education and the academic development of students.
        </p>

        <div className="about-grid">
          <article className="info-card">
            <h3>Our Vision</h3>
            <p>
              To be a premier technical institute catering to the skill and
              professional development of students from rural areas.
            </p>
          </article>

          <article className="info-card">
            <h3>Our Mission</h3>
            <p>
              To promote excellence in teaching and learning, provide quality
              education, and support employability and self-employment.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

export default AboutCollege;
