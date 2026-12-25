
function AboutCollege() {
  const programmes = [
    {
      number: "01",
      title: "Bachelor of Computer Applications",
      short: "BCA",
      duration: "3 Years · 6 Semesters",
      description: "Build practical skills in computer applications and information technology through the college’s three-year, six-semester BCA programme.",
    },
    {
      number: "02",
      title: "Bachelor of Design",
      short: "Fashion Design",
      duration: "4 Years",
      description: "Explore creativity, fashion concepts, design skills and professional development.",
    },
    {
      number: "03",
      title: "B.Sc. Clinical Laboratory Science",
      short: "B.Sc. CLS",
      duration: "3 Years",
      description: "Study clinical laboratory science, medical applications and laboratory practices.",
    },
    {
      number: "04",
      title: "B.Sc. Microbiology",
      short: "B.Sc. Microbiology",
      duration: "3 Years",
      description: "Explore microorganisms, laboratory science and microbiological applications.",
    },
    {
      number: "05",
      title: "M.Sc. Computer Science",
      short: "M.Sc. CS",
      duration: "2 Years",
      description: "Advance your knowledge in computer science and related technologies.",
    },
    {
      number: "06",
      title: "M.Sc. Microbiology",
      short: "M.Sc. Microbiology",
      duration: "2 Years",
      description: "Build advanced knowledge in microbiology and scientific study.",
    },
  ];

  const values = [
    {
      icon: "💡",
      title: "Innovation",
      description: "Encouraging innovative thinking in education, learning and professional development.",
    },
    {
      icon: "🤝",
      title: "Caring",
      description: "Understanding students' needs and providing a supportive learning environment.",
    },
    {
      icon: "🏆",
      title: "Excellence",
      description: "Striving for excellence in teaching, learning and educational services.",
    },
  ];

  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            JEEVAN REKHA PRATISHTHAN
          </span>

          <h1>
            Empowering Women
            <br />
            Through <span>Education</span>
          </h1>

          <p>
            Jeevan Rekha Pratishthan’s Mahila B.C.A.
            Mahavidyalaya, Latur — committed to meaningful
            education, confidence and professional development.
          </p>

          <a href="#about-institution" className="about-hero-btn">
            Discover Our College →
          </a>
        </div>

        <div className="about-hero-decoration">
          <div className="about-decoration-circle">
            🎓
          </div>
          <span>Learn • Grow • Achieve</span>
        </div>
      </section>

      {/* Institution Introduction */}
      <section
        className="about-section container"
        id="about-institution"
      >
        <div className="about-intro-grid">
          <div>
            <span className="about-section-label">
              ABOUT THE INSTITUTION
            </span>

            <h2>
              A Journey Towards
              <span> Women's Empowerment</span>
            </h2>
          </div>

          <div className="about-intro-text">
            <p>
              Jeevan Rekha Pratishthan began its journey in
              1994 with the aim of providing meaningful
              education and enhancing self-confidence among
              women.
            </p>

            <p>
              Inspired by this vision, Mahila B.C.A.
              Mahavidyalaya was established in 2008 with
              recognition from S.N.D.T. Women's University,
              Mumbai.
            </p>

            <p>
              The institution focuses on quality education,
              skill development and creating opportunities
              for students, particularly from rural areas.
            </p>

            <p>
              The BCA programme is affiliated with S.N.D.T. Women’s
              University and is organised into three years and six
              semesters. Students can browse the TY BCA Semester V
              study notes in the learning portal.
            </p>
          </div>
        </div>

        <div className="about-highlight">
          <div>
            <strong>1994</strong>
            <span>Jeevan Rekha Pratishthan established</span>
          </div>

          <div>
            <strong>2008</strong>
            <span>Mahila B.C.A. Mahavidyalaya established</span>
          </div>

          <div>
            <strong>6</strong>
            <span>Programmes listed on the college website</span>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="about-vision-section">
        <div className="container">
          <div className="about-centered-heading">
            <span className="about-section-label">
              OUR DIRECTION
            </span>

            <h2>Vision & Mission</h2>

            <p>
              Our educational direction and commitment
              towards student development.
            </p>
          </div>

          <div className="about-grid">
            <article className="about-info-card about-vision-card">
              <div className="about-card-icon">🌟</div>
              <h3>Our Vision</h3>

              <p>
                To be a premier Technical Institute catering
                to the skill and professional development
                of the rural area students.
              </p>
            </article>

            <article className="about-info-card">
              <div className="about-card-icon">🎯</div>
              <h3>Our Mission</h3>

              <ul>
                <li>
                  To achieve excellence in teaching-learning process.
                </li>
                <li>
                  To provide quality education to rural and tribal students.
                </li>
                <li>
                  To make students employable and self-employable.
                </li>
                <li>
                  To improve their livelihood and contribute to India's progress.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="about-section container">
        <div className="about-centered-heading">
          <span className="about-section-label">
            WHAT WE BELIEVE IN
          </span>

          <h2>Our Core Values</h2>

          <p>
            Principles that guide our educational environment.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value) => (
            <article className="about-value-card" key={value.title}>
              <div className="about-card-icon">
                {value.icon}
              </div>

              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Academic Programmes */}
      <section className="about-programmes-section">
        <div className="container">
          <div className="about-centered-heading">
            <span className="about-section-label">
              LEARNING OPPORTUNITIES
            </span>

            <h2>Our Academic Programmes</h2>

            <p>
              Explore the undergraduate and postgraduate
              programmes listed by our institution.
            </p>
          </div>

          <div className="about-programmes-grid">
            {programmes.map((programme) => (
              <article
                className="about-programme-card"
                key={programme.number}
              >
                <span className="about-programme-number">
                  {programme.number}
                </span>

                <span className="about-programme-short">
                  {programme.short}
                </span>

                <h3>{programme.title}</h3>

                <p>{programme.description}</p>

                <span className="about-duration">
                  <span>Duration</span>
                  <strong>{programme.duration}</strong>
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="about-contact-section">
        <div className="container about-contact-grid">
          <div>
            <span className="about-section-label">
              GET IN TOUCH
            </span>

            <h2>
              Connect With
              <span> Our College</span>
            </h2>

            <p>
              For admissions, academic information and
              other enquiries, contact the college.
            </p>

            <a
              href="https://mahilabca.com/"
              target="_blank"
              rel="noreferrer"
              className="about-contact-btn"
            >
              Visit Official Website →
            </a>
          </div>

          <div className="about-contact-details">
            <div>
              <span>📍 Address</span>
              <p>
                Plot No. E-51, Behind Ford Showroom,
                M.I.D.C., Latur – 413531,
                Maharashtra, India.
              </p>
            </div>

            <div>
              <span>📞 Phone</span>
              <a href="tel:9372346476">9372346476</a>
              <a href="tel:02382224556">02382-224556</a>
            </div>

            <div>
              <span>✉️ Email</span>
              <a href="mailto:241.mahilalatur@gmail.com">
                241.mahilalatur@gmail.com
              </a>
            </div>

            <div>
              <span>🌐 Website</span>
              <a
                href="https://mahilabca.com/"
                target="_blank"
                rel="noreferrer"
              >
                www.mahilabca.com
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default AboutCollege;
