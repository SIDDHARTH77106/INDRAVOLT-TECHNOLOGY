import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Icons
import { FaIndustry, FaCogs, FaShieldAlt } from "react-icons/fa";

// Banner Images
const bannerImages = [
  "/projects/bg2.jpg",
  "/projects/bg3.jpg",
  "/projects/bg4.jpg",
];

// 3 Premium Services
const services = [
  {
    name: "Industrial & Commercial Solutions",
    icon: (
      <FaIndustry className="text-yellow-500 text-6xl mx-auto mb-4 drop-shadow-[0_0_20px_rgba(255,200,0,0.5)]" />
    ),
    description:
      "Advanced industrial & commercial engineering with scalable infrastructure solutions.",
  },
  {
    name: "Customized Supply & Sourcing",
    icon: (
      <FaCogs className="text-yellow-500 text-6xl mx-auto mb-4 drop-shadow-[0_0_20px_rgba(255,200,0,0.5)]" />
    ),
    description:
      "Smart procurement & custom sourcing, designed for efficiency & high-volume operations.",
  },
  {
    name: "Testing & Safety Services",
    icon: (
      <FaShieldAlt className="text-yellow-500 text-6xl mx-auto mb-4 drop-shadow-[0_0_20px_rgba(255,200,0,0.5)]" />
    ),
    description:
      "Certified testing, inspection, safety verification & government standards compliance.",
  },
];

const Services = () => {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bannerImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* 🔸 Animated Banner */}
      <div className="relative h-[360px] overflow-hidden shadow-lg">
        {bannerImages.map((img, index) => (
          <motion.div
            key={index}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${img})`,
              opacity: bgIndex === index ? 1 : 0,
              transition: "opacity 1.5s ease-in-out",
            }}
          />
        ))}

        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10"></div>

        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-6">
          <motion.h1
            className="text-white text-6xl font-extrabold tracking-wide drop-shadow-xl"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Our Services
          </motion.h1>

          <motion.p
            className="text-yellow-300 mt-3 text-lg tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/" className="hover:underline">Home</Link> / Services
          </motion.p>
        </div>
      </div>

      {/* TITLE */}
      <div className="max-w-7xl mx-auto p-6 mt-20">
        <motion.h2
          className="text-center text-5xl font-extrabold bg-gradient-to-r from-yellow-500 to-orange-600 bg-clip-text text-transparent mb-14"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What We Offer
        </motion.h2>

        {/* PREMIUM SERVICE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.06,
                boxShadow: "0 15px 45px rgba(0,0,0,0.35)",
              }}
              className="
                p-10 rounded-3xl text-center 
                bg-white 
                border border-gray-200 
                shadow-[0_4px_20px_rgba(0,0,0,0.1)] 
                transition-all duration-300
              "
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              {service.icon}

              {/* FIXED TEXT (Clean Black Apple Style) */}
              <h3 className="text-2xl font-extrabold text-gray-900 tracking-wide mb-3">
                {service.name}
              </h3>

              <p className="text-gray-600 text-base leading-relaxed px-2">
                {service.description}
              </p>

              <motion.button
                className="mt-6 px-6 py-2 rounded-full bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition"
                whileHover={{ scale: 1.1 }}
              >
                Learn More →
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
