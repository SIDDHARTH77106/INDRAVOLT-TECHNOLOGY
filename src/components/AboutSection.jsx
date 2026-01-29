import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const AboutSection = () => {
  return (
    <SectionWrapper id="about">
      <motion.div
        className="
          relative z-10 max-w-5xl mx-auto px-8 sm:px-14 py-14 
          rounded-3xl 
          backdrop-blur-lg 
          bg-white/15 
          shadow-[0_8px_40px_rgba(0,0,0,0.25)]
          border border-white/20 
          text-center
        "
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Title */}
        <motion.h2
          className="text-4xl sm:text-5xl font-extrabold text-yellow-300 mb-6 drop-shadow-lg"
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Indravolt Technology
        </motion.h2>

        {/* Paragraph 1 */}
        <motion.p
          className="text-lg sm:text-xl max-w-4xl mx-auto text-white/90 leading-relaxed"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          At{" "}
          <span className="font-semibold text-yellow-300">
            Indravolt Technology
          </span>
          , we’re dedicated to shaping infrastructure with precision and
          purpose. Our expertise includes{" "}
          <span className="font-semibold text-yellow-300">bridge construction</span>
          ,{" "}
          <span className="font-semibold text-yellow-300">road development</span>
          , and durable commercial & residential foundations.
        </motion.p>

        {/* Paragraph 2 */}
        <motion.p
          className="mt-6 text-lg sm:text-xl max-w-4xl mx-auto text-white/85 leading-relaxed"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          Every project we deliver is built with{" "}
          <span className="text-yellow-300 font-semibold">trust</span>,{" "}
          <span className="text-yellow-300 font-semibold">quality</span>, and{" "}
          <span className="text-yellow-300 font-semibold">on-time performance</span>.  
          We don’t just build structures — we build long-lasting relationships.
        </motion.p>
      </motion.div>
    </SectionWrapper>
  );
};

export default AboutSection;
