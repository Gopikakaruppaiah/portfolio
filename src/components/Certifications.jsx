import React from "react";
import { motion } from "framer-motion";

const certifications = [
  {
    title: "NPTEL Cloud Computing",
    year: "2025",
  },
  {
    title: "Coursera Advanced Statistical Analysis and Tools",
    year: "2025",
  },
  {
    title: "LinkedIn Learning Certification",
    year: "",
  },
  {
    title: "Bentley Certification",
    year: "",
  },
  {
    title: "MathWorks Certification",
    year: "",
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 px-6 bg-[#0f172a]">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        Certifications
      </h2>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 max-w-6xl mx-auto">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-[#1e293b] rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-lg border border-gray-700 min-h-[180px]"
          >
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center mb-4">
              🎓
            </div>

            <h3 className="text-white font-semibold text-lg">
              {cert.title}
            </h3>

            {cert.year && (
              <p className="text-gray-400 mt-2">{cert.year}</p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;