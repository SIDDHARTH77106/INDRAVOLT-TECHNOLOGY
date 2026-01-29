import React from "react";
import { motion } from "framer-motion";

const openings = [
  { title: "🏗️ Site Engineer", exp: "2+ Years Experience" },
  { title: "🎨 Interior Designer", exp: "1+ Years Experience" },
  { title: "📐 Junior Architect", exp: "Fresher Friendly" },
];

const Career = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-6 py-20">

      {/* 🌈 Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-200 via-white to-yellow-100 animate-gradient-x"></div>
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm"></div>

      <div className="relative z-10 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-gray-800 mb-6"
        >
          Build Your Career with{" "}
          <span className="text-orange-600">INDRAVOLT TECHNOLOGY</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-700 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Join a team that builds the future of infrastructure and design.
          At <b>Indravolt TECHNOLOGY</b>, we value creativity, precision, and passion — 
          giving you the platform to shape tomorrow’s skylines.
        </motion.p>

        <motion.a
          href="mailto:jay.mishra6@gmail.com"
          whileHover={{ scale: 1.05 }}
          className="inline-block bg-orange-600 text-white px-8 py-3 rounded-full shadow-lg hover:bg-orange-700 transition-all"
        >
          Apply Now
        </motion.a>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-semibold mb-6 text-gray-800">
            Current Openings
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {openings.map((job, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-orange-100 hover:shadow-orange-200 transition"
              >
                <h4 className="text-lg font-semibold text-orange-700 mb-2">
                  {job.title}
                </h4>
                <p className="text-gray-600">{job.exp}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Career;
