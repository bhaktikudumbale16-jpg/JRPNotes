
import Hero from "../components/Hero";
import HomeSection from "../components/Home";
import NoticeBoard from "../components/NoticeBoard";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";
import Gallery from "./Gallery";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Academic Resources */}
      <HomeSection />

      {/* Departments and Courses */}
      <section className="container section">
        <div className="section-heading">
          <p className="eyebrow">OUR PROGRAMMES</p>
          <h2>Explore Departments & Courses</h2>
          <p>Discover our academic programmes and courses.</p>
        </div>

        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Latest Announcements */}
      <section className="container section">
        <NoticeBoard />
      </section>

      {/* College Gallery */}
      <Gallery preview={true} />
    </>
  );
}

export default Home;
