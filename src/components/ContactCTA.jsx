import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const logo = "/nitish logo.png"; // Image inside public folder

// ------------------ CONTACT CTA MERGED VERSION ---------------------
export const ContactCTA = () => {
  return (
    <SectionWrapper bgImage="/projects/Commercial-1-1000x500.jpg">
      <motion.div
        className="relative max-w-5xl mx-auto text-center bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-12 shadow-2xl"
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.4 }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Logo */}
        <img
          src={logo}
          alt="Nitish Constructions Logo"
          className="h-24 mx-auto mb-6 animate-pulse drop-shadow-lg"
        />

        {/* Heading */}
        <motion.h2
          className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Let's Build Something Great!
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          className="mt-5 text-lg text-white/90 drop-shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Contact us today and get a free quote instantly.
        </motion.p>

        {/* Call Button */}
        <motion.a
          href="tel:+911234567890"
          className="inline-block mt-8 bg-red-600 text-white px-10 py-4 rounded-full font-semibold hover:bg-red-700 transition duration-300 shadow-lg"
          whileTap={{ scale: 0.9 }}
        >
          Call Now
        </motion.a>
      </motion.div>
    </SectionWrapper>
  );
};

// ------------------ HERO SECTION MERGED VERSION ---------------------
export const HeroSection = ({ bgImage }) => (
  <SectionWrapper
    bgImage={bgImage}
    isFullScreen={true}
    overlay="linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))"
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="z-10 max-w-3xl mx-auto text-white text-center"
    >
      <img
        src={logo}
        alt="Nitish Logo"
        className="h-24 mx-auto mb-6 animate-pulse drop-shadow-lg"
      />

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-5xl font-extrabold uppercase leading-tight drop-shadow-xl text-yellow-300"
      >
        Nitish Constructions
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-4 text-xl font-medium text-white"
      >
        Civil Engineering Works & Government Contractor
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="mt-2 max-w-xl mx-auto text-blue-100"
      >
        25+ Years of Infrastructure Excellence Across India
      </motion.p>
    </motion.div>
  </SectionWrapper>
);

export default ContactCTA;
