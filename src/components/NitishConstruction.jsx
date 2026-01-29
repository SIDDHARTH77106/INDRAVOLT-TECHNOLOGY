import React, { useState, useEffect } from "react";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ServicesSection from "./ServicesSection";
import ProjectGallery from "./ProjectGallery";
import ContactCTA from "./ContactCTA";
import FloatingButtons from "./FloatingButtons";
import { bgImages } from "../data/data";
import AnimatedBackground from "./AnimatedBackground";

const NitishConstruction = () => {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full text-gray-900">

      {/* 🌆 Animated Background */}
      <AnimatedBackground images={bgImages} interval={8000} />

      {/* 🧱 Main Sections */}
      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectGallery />
        <ContactCTA />
        <FloatingButtons />

        {/* ⭐ Gives space for footer */}
        <div className="pb-32"></div>
      </div>
    </div>
  );
};

export default NitishConstruction;
