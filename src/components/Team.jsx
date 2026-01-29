import React from "react";
import { motion } from "framer-motion";

const Team = () => {
  return (
    <section className="py-16 px-6 bg-gray-50 text-center" id="team">
      <h2 className="text-4xl font-bold mb-6 text-gray-800">Our Expert Team</h2>
      <p className="text-lg mb-10 text-gray-600 max-w-2xl mx-auto">
        Meet the skilled professionals who bring your dream project to life with dedication and precision.
      </p>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-[#ff914d] hover:bg-[#ff7b29] text-white px-6 py-3 rounded-full shadow-lg transition-all duration-300"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Meet Our Team
      </motion.button>
    </section>
  );
};

export default Team;
