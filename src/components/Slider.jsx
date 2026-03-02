 import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Home = () => {
  const departments = [
    { name: "BCA", icon: "https://cdn-icons-png.flaticon.com/512/2721/2721295.png" },
    { name: "BSC CLS", icon: "https://img.icons8.com/color/512/microscope.png" },
    { name: "BSC Micro", icon: "https://cdn-icons-png.flaticon.com/512/3063/3063811.png" },
    { name: "MSC CS", icon: "https://cdn-icons-png.flaticon.com/512/906/906334.png" },
    { name: "B Design", icon: "https://cdn-icons-png.flaticon.com/512/1829/1829586.png" },
  ];

  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const visibleCount = typeof window !== "undefined" && window.innerWidth < 768 ? 1 : 3;

  const visibleDepartments = Array.from({ length: visibleCount }, (_, i) =>
    departments[(index + i) % departments.length]
  );

  const nextSlide = useCallback(() => {
    setIndex((prev) => (prev + 1) % departments.length);
  }, [departments.length]);

  const prevSlide = useCallback(() => {
    setIndex((prev) => (prev - 1 < 0 ? departments.length - 1 : prev - 1));
  }, [departments.length]);

  const goToSlide = useCallback((slideIndex) => {
    setIndex(slideIndex);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || isPaused) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, isPaused, nextSlide]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="w-full bg-white py-12 px-4">
      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 15px rgba(251, 146, 60, 0.3); }
          50% { box-shadow: 0 0 30px rgba(251, 146, 60, 0.5); }
        }
        .slide-in-left {
          animation: slideInLeft 0.6s ease-out;
        }
        .float-icon {
          animation: float 3s ease-in-out infinite;
        }
        .glow-btn {
          animation: glow 2s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-2 text-gray-900">
            Our Departments
          </h2>
          <p className="text-base text-gray-600">
            Explore our diverse range of academic programs
          </p>
        </div>

        <div
          className="relative w-full"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-0 md:-left-20 top-1/2 -translate-y-1/2 z-30 bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 glow-btn"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-16">
            {visibleDepartments.map((dept, i) => (
              <div
                key={`${dept.name}-${i}`}
                className={`flex flex-col items-center justify-center h-48 rounded-2xl bg-white border-2 border-orange-400 hover:border-orange-500 hover:scale-105 hover:shadow-xl transition-all duration-500 cursor-pointer group shadow-md slide-in-left`}
              >
                <div className="relative mb-3">
                  <div className="absolute inset-0 bg-orange-500 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                  <img
                    src={dept.icon}
                    alt={dept.name}
                    className="w-16 h-16 md:w-20 md:h-20 relative z-10 drop-shadow-md group-hover:scale-110 transition-transform duration-500 float-icon"
                  />
                </div>
                <p className="text-lg md:text-xl font-bold text-gray-800 text-center px-3 group-hover:text-orange-600 transition-colors duration-300">
                  {dept.name}
                </p>
                <div className="mt-3 w-12 h-1 bg-orange-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-0 md:-right-20 top-1/2 -translate-y-1/2 z-30 bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 glow-btn"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex justify-center items-center gap-2 mt-8">
          {departments.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-300 rounded-full ${
                i === index
                  ? "w-8 h-2 bg-orange-500 shadow-md"
                  : "w-2 h-2 bg-orange-300 hover:bg-orange-400"
              }`}
            />
          ))}
        </div>

      
      </div>
    </div>
  );
};

export default Home;