import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

import {
  FaIndustry,
  FaCogs,
  FaHandshake,
  FaFileContract,
  FaBolt,
  FaShieldAlt,
} from "react-icons/fa";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.25 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

// NEW PROFESSIONAL SERVICE LIST
const services = [
  {
    name: "Industrial & Commercial Solutions",
    icon: <FaIndustry size={40} className="mx-auto mb-4 text-yellow-400" />,
    description:
      "High-grade engineering and industrial solutions tailored for large-scale commercial requirements.",
  },
  {
    name: "Customized Supply & Sourcing",
    icon: <FaCogs size={40} className="mx-auto mb-4 text-yellow-400" />,
    description:
      "End-to-end sourcing, procurement, and customized supply solutions for all project needs.",
  },
  {
    name: "Reliable Service & Support",
    icon: <FaHandshake size={40} className="mx-auto mb-4 text-yellow-400" />,
    description:
      "Dedicated technical support and reliable after-service assistance for continuous operations.",
  },
  {
    name: "Government & Private Tender Supply",
    icon: <FaFileContract size={40} className="mx-auto mb-4 text-yellow-400" />,
    description:
      "Experienced in managing government and private tenders with compliant, high-quality delivery.",
  },
  {
    name: "Electrical & Electronic Component Supply",
    icon: <FaBolt size={40} className="mx-auto mb-4 text-yellow-400" />,
    description:
      "Specialized supply of electrical materials and precision electronic components for industry use.",
  },
  {
    name: "Testing & Safety Services",
    icon: (
      <FaShieldAlt size={40} className="mx-auto mb-4 text-yellow-400" />
    ),
    description:
      "Certified testing, inspection, and safety compliance services for industrial infrastructure.",
  },
];

const ServicesSection = () => {
  return (
    <SectionWrapper id="services">
      <motion.div
        className="
          max-w-6xl mx-auto
          p-10 sm:p-14
          rounded-3xl
          bg-black/30 
          backdrop-blur-xl
          border border-white/20
          shadow-[0_8px_40px_rgba(0,0,0,0.35)]
        "
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* HEADER */}
        <motion.h2
          className="text-4xl sm:text-5xl font-extrabold text-center text-yellow-300 mb-12 drop-shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Professional Services
        </motion.h2>

        {/* SERVICES GRID */}
        <motion.div
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-8"
          variants={container}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{
                scale: 1.06,
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                boxShadow: "0 10px 35px rgba(0,0,0,0.4)",
              }}
              className="
                p-6 text-center
                rounded-2xl
                bg-white/10
                backdrop-blur-md
                border border-white/10
                transition-all duration-300 cursor-pointer
              "
            >
              {service.icon}
              <h3 className="text-xl font-bold mb-2 text-white drop-shadow-md">
                {service.name}
              </h3>
              <p className="text-gray-200 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
};

export default ServicesSection;
