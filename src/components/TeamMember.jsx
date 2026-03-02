import React from "react";
import { motion } from "framer-motion";

const teamMembers = [
  { name: "Mitali Jaybhaye", role: "Team Member" },
  { name: "Nandini Chavan", role: "Team Member" },
  { name: "Rupali Kinkar", role: "Team Member" },
  { name: "Sakshi Shinde", role: "Team Member" },
  { name: "Rutuja Pawar", role: "Team Member" },
  { name: "Shruti Tambare", role: "Team Member" },
  { name: "Bhakti Kudumbale", role: "Team Member" },
];

const cardVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

export default function TeamMembers() {
  return (
    <div className="py-16 px-6 bg-linear-to-br from-orange-100 via-white to-red-50">
      <h2 className="text-4xl font-bold text-center mb-10" style={{ color: '#FF4D00' }}>
        Team Members
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
        {teamMembers.map((member, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.5, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            style={{ borderColor: '#FF4D00', borderWidth: '1px' }}
          >
            <div 
              className="w-20 h-20 flex items-center justify-center rounded-full mx-auto text-3xl font-extrabold shadow-md text-white"
              style={{ backgroundColor: '#FF4D00' }}
            >
              {member.name.charAt(0)}
            </div>

            <h3 className="text-xl font-semibold text-center mt-4 text-gray-800">
              {member.name}
            </h3>

            <p className="text-center text-gray-500">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}