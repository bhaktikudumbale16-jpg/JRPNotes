
// import { Link } from "react-router-dom";

// function Hero() {
//   return (
//     <section className="home-hero">

//       <video
//   className="home-hero-video"
//   autoPlay
//   muted
//   loop
//   playsInline
// >
//   <source src="/college-drone-video.mp4" type="video/mp4" />
// </video>

//       <div className="home-hero-overlay"></div>

//       <div className="home-hero-content">
//         <span className="home-hero-label">
//           JEEVAN REKHA PRATISHTHAN'S
//         </span>

//         <h1>
//           Mahila B.C.A. Mahavidyalaya
//         </h1>

//         <p className="home-hero-location">
//           Latur, Maharashtra
//         </p>

//         <p className="home-hero-description">
//           Empowering Women Through Quality Education
//           and Technology.
//         </p>

//         <div className="home-hero-actions">
//           <Link to="/study-materials" className="hero-btn-primary">
//             Explore Resources →
//           </Link>

//           <Link to="/about" className="hero-btn-outline">
//             About College
//           </Link>
//         </div>
//       </div>

//     </section>
//   );
  
// }

// export default Hero;

import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="home-hero">

      {/* Full-screen background video */}
      <video
        className="home-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source
          src="/college-drone-video.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay */}
      <div className="home-hero-overlay"></div>

      {/* Hero content */}
      <div className="home-hero-content">

        <span className="home-hero-label">
          JEEVAN REKHA PRATISHTHAN'S
        </span>

        <h1>Mahila B.C.A. Mahavidyalaya</h1>

        <p className="home-hero-location">
          Latur, Maharashtra
        </p>

        <p className="home-hero-description">
          Empowering Women Through Quality Education
          and Technology.
        </p>

        <div className="home-hero-actions">
          <Link
            to="/study-materials"
            className="hero-btn-primary"
          >
            Explore Resources →
          </Link>

          <Link
            to="/about"
            className="hero-btn-outline"
          >
            About College
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Hero;
