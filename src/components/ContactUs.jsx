import React from "react";
import { Sparkles, Heart, Rocket, Star, Lightbulb, Trophy } from "lucide-react";

export default function Contact() {
  const slogans = [
    { text: "Dream Big, Start Small, Act Now", icon: <Rocket className="w-5 h-5" /> },
    { text: "Your Potential is Limitless", icon: <Star className="w-5 h-5" /> },
    { text: "Every Expert Was Once a Beginner", icon: <Lightbulb className="w-5 h-5" /> },
    { text: "Success is a Journey, Not a Destination", icon: <Trophy className="w-5 h-5" /> },
    { text: "Believe in Your Abilities", icon: <Heart className="w-5 h-5" /> },
    { text: "Small Steps Lead to Big Achievements", icon: <Sparkles className="w-5 h-5" /> }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center px-6 py-16">

      {/* HEADER SECTION */}
      <h1 className="text-4xl md:text-5xl font-bold text-orange-600 text-center drop-shadow-sm">
        Contact Us
      </h1>

      {/* MOTIVATION TAGLINE */}
      <p className="mt-4 text-lg md:text-xl font-semibold text-orange-600">
        
      </p>

      {/* SUB TEXT */}
      <p className="mt-2 text-center text-gray-600 max-w-xl">
        We believe every student has a story, a dream and a journey.  
        Reach out anytime — we're here to help you grow, learn and succeed.
      </p>

      {/* MAIN CONTAINER WITH FLEX LAYOUT */}
      <div className="mt-12 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* CONTACT FORM */}
        <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 border border-gray-100 transition-all hover:shadow-2xl duration-300">
          <div className="grid grid-cols-1 gap-6">

            <div>
              <label className="text-sm font-semibold text-gray-600">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full mt-2 p-3 border rounded-xl outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full mt-2 p-3 border rounded-xl outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full mt-2 p-3 border rounded-xl outline-none focus:ring-2 focus:ring-orange-400"
              ></textarea>
            </div>

            <button
              onClick={handleSubmit}
              className="mt-4 w-full bg-orange-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-orange-700 transition-all"
            >
              Send Message
            </button>

          </div>
        </div>

        {/* MOTIVATIONAL SLOGANS SIDEBAR */}
        <div className="flex flex-col gap-4">
          <div className="bg-orange-600 text-white rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
              <Sparkles className="w-6 h-6" />
              Words to Inspire
            </h2>
            <p className="text-orange-100 text-sm">
              Let these words guide you on your journey
            </p>
          </div>

          {slogans.map((slogan, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 shadow-lg border border-gray-100 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="bg-orange-600 text-white p-3 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  {slogan.icon}
                </div>
                <p className="text-gray-700 font-medium leading-relaxed flex-1 pt-2">
                  {slogan.text}
                </p>
              </div>
            </div>
          ))}

          {/* EXTRA INSPIRATION CARD */}
          <div className="bg-orange-600 text-white rounded-xl p-6 shadow-xl mt-2">
            <p className="text-lg font-semibold text-center">
              "The future belongs to those who believe in the beauty of their dreams."
            </p>
            <p className="text-center text-sm mt-2 text-orange-100">
              — Eleanor Roosevelt
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}