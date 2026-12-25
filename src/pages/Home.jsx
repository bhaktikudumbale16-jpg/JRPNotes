
// import Hero from "../components/Hero";
// import HomeSection from "../components/Home";
// import NoticeBoard from "../components/NoticeBoard";
// import CourseCard from "../components/CourseCard";
// import courses from "../data/courses";
// import Gallery from "./Gallery";

// function Home() {
//   return (
//     <main className="home-page">

//       {/* Hero - Existing video background component */}
//       <section className="home-hero">
//         <Hero />
//       </section>

//       {/* Academic Resources */}
//       <HomeSection />

//       {/* Our Programmes */}
//       <section className="home-programmes section">
//         <div className="container">

//           <div className="home-section-heading">
//             <span className="home-eyebrow">
//               ACADEMIC EXCELLENCE
//             </span>

//             <h2>
//               Explore Our <span>Programmes</span>
//             </h2>

//             <p>
//               Discover academic opportunities designed to
//               build knowledge, skills and confidence.
//             </p>
//           </div>

//           <div className="course-grid home-course-grid">
//             {courses.map((course) => (
//               <CourseCard
//                 key={course.id}
//                 course={course}
//               />
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* Notice Board */}
//       <section className="home-notice-section section">
//         <div className="container">

//           <div className="home-section-heading">
//             <span className="home-eyebrow">
//               STAY UPDATED
//             </span>

//             <h2>
//               Latest <span>Announcements</span>
//             </h2>

//             <p>
//               Stay informed about important academic updates,
//               activities and college announcements.
//             </p>
//           </div>

//           <div className="home-notice-card">
//             <NoticeBoard />
//           </div>

//         </div>
//       </section>

//       {/* College Gallery */}
//       <section className="home-gallery-section">
//         <div className="container">

//           <div className="home-section-heading">
//             <span className="home-eyebrow">
//               CAMPUS LIFE
//             </span>

//             <h2>
//               Moments That <span>Inspire</span>
//             </h2>

//             <p>
//               Explore memorable moments, campus activities
//               and events from our college.
//             </p>
//           </div>

//         </div>

//         <Gallery preview={true} />
//       </section>

//       {/* Closing Section */}
//       <section className="home-cta-section">
//         <div className="container home-cta-content">

//           <span>YOUR FUTURE STARTS HERE</span>

//           <h2>
//             Learn Today. Lead Tomorrow.
//           </h2>

//           <p>
//             Take the next step in your academic journey
//             with Mahila B.C.A. Mahavidyalaya, Latur.
//           </p>

//           <a href="/study-materials" className="home-cta-button">
//             Explore Study Materials
//             <span>→</span>
//           </a>

//         </div>
//       </section>

//     </main>
//   );
// }

// export default Home;

import Hero from "../components/Hero";
import HomeSection from "../components/Home";
import NoticeBoard from "../components/NoticeBoard";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";
import Gallery from "./Gallery";

function Home() {
  return (
    <main className="home-page">

      {/* Full Screen Video Hero */}
      <Hero />

      {/* Academic Resources */}
      <HomeSection />

      {/* Our Programmes */}
      <section className="home-programmes section">
        <div className="container">
          <div className="home-section-heading">
            <span className="home-eyebrow">
              ACADEMIC EXCELLENCE
            </span>

            <h2>
              Explore Our <span>Programmes</span>
            </h2>

            <p>
              Discover academic opportunities designed to
              build knowledge, skills and confidence.
            </p>
          </div>

          <div className="course-grid home-course-grid">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Notice Board */}
      <section className="home-notice-section section">
        <div className="container">
          <div className="home-section-heading">
            <span className="home-eyebrow">
              STAY UPDATED
            </span>

            <h2>
              Latest <span>Announcements</span>
            </h2>

            <p>
              Stay informed about important academic updates,
              activities and college announcements.
            </p>
          </div>

          <div className="home-notice-card">
            <NoticeBoard />
          </div>
        </div>
      </section>

      {/* College Gallery */}
      <section className="home-gallery-section">
        <div className="container">
          <div className="home-section-heading">
            <span className="home-eyebrow">
              CAMPUS LIFE
            </span>

            <h2>
              Moments That <span>Inspire</span>
            </h2>

            <p>
              Explore memorable moments, campus activities
              and events from our college.
            </p>
          </div>
        </div>

        <Gallery preview={true} />
      </section>

      {/* Closing Section */}
      <section className="home-cta-section">
        <div className="container home-cta-content">
          <span>YOUR FUTURE STARTS HERE</span>

          <h2>Learn Today. Lead Tomorrow.</h2>

          <p>
            Take the next step in your academic journey
            with Mahila B.C.A. Mahavidyalaya, Latur.
          </p>

          <a
            href="/study-materials"
            className="home-cta-button"
          >
            Explore Study Materials
            <span>→</span>
          </a>
        </div>
      </section>

    </main>
  );
}

export default Home;
