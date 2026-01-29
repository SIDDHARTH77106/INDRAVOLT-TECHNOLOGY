import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const logo = "/nitish logo.png"; 

const HeroSection = () => {
  return (
    <SectionWrapper isFullScreen>
      <motion.div
        className="
          max-w-3xl mx-auto text-center 
          px-8 py-12 
          rounded-3xl
          backdrop-blur-xl 
          bg-black/30 
          border border-white/20
          shadow-[0_8px_40px_rgba(0,0,0,0.4)]
          space-y-6
        "
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Logo */}
        <motion.img
          src={logo}
          alt="Company Logo"
          className="h-28 mx-auto drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        />

        {/* Title */}
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-[0_8px_25px_rgba(0,0,0,0.6)]"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          INDRAVOLT TECHNOLOGY
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-xl md:text-2xl text-gray-200 drop-shadow-[0_4px_15px_rgba(0,0,0,0.5)] font-medium"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Building your vision with quality & precision
        </motion.p>
      </motion.div>
    </SectionWrapper>
  );
};

export default HeroSection;
