import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const About = () => {
  return (
    <SectionWrapper id="aboutPage">
      <motion.div
        className="
          max-w-5xl mx-auto px-8 sm:px-14 py-14
          rounded-3xl
          backdrop-blur-xl 
          bg-white/25 
          border border-white/30
          shadow-[0_8px_50px_rgba(0,0,0,0.35)]
          text-gray-200
        "
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <h1 className="
            text-4xl sm:text-5xl 
            font-extrabold 
            text-yellow-300 
            mb-8 
            text-center
            drop-shadow-lg
        ">
          About Us
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed mb-6 text-gray-100">
          <strong className="text-yellow-300">Jay Construction</strong> is a
          leading civil engineering company with decades of excellence...
        </p>

        <p className="text-lg sm:text-xl leading-relaxed mb-6 text-gray-100">
          Our journey began with a commitment to engineering precision...
        </p>

        <p className="text-lg sm:text-xl leading-relaxed mb-6 text-gray-100">
          With a skilled team and modern technology...
        </p>

        <p className="text-lg sm:text-xl leading-relaxed text-gray-100">
          We don’t just build structures — we build trust and legacy.
        </p>
      </motion.div>
    </SectionWrapper>
  );
};

export default About;
