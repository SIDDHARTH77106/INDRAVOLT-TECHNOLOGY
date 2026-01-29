import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { container, item } from "../data/animations";
import { projectGroups } from "../data/data";

const ProjectGallery = () => (
  <SectionWrapper
    id="projects"
    bgImage="/projects/bg-animated.gif"
    overlay="rgba(255,255,255,0.2)"
  >
    <div className="relative z-10 max-w-screen-xl mx-auto px-6 py-20">
      {/* Section Header */}
      <motion.div
        className="text-center mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={item}
      >
        <h2 className="text-4xl font-bold text-indigo-800">Our Key Projects</h2>
        <p className="text-gray-600 mt-2">
          A glimpse into our engineering excellence
        </p>
      </motion.div>

      {/* Project Grid */}
      <motion.div
        className="grid md:grid-cols-2 gap-10"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {projectGroups.map((group, index) => (
          <motion.div
            key={index}
            className="bg-white shadow-xl rounded-xl p-4"
            variants={item}
          >
            <h3 className="text-xl font-semibold text-indigo-700 mb-4">
              {group.title}
            </h3>

            <Carousel
              autoPlay
              infiniteLoop
              showThumbs={false}
              showStatus={false}
              interval={4000}
              stopOnHover
            >
              {group.images.map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="rounded-xl overflow-hidden min-h-[300px]"
                >
                  <img
                    src={src}
                    onError={(e) =>
                      (e.target.src = "/projects/No-Image-Placeholder.svg")
                    }
                    alt={`${group.title} ${i + 1}`}
                    className="h-64 w-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </motion.div>
              ))}
            </Carousel>
          </motion.div>
        ))}
      </motion.div>

      {/* QR Code */}
      <motion.div
        className="flex justify-end mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="text-right">
          <p className="text-sm text-gray-600 mb-1">
            Scan for portfolio & contact
          </p>
          <img
            src="/qrcode.png"
            alt="QR Code"
            className="h-24 w-24 object-contain"
          />
        </div>
      </motion.div>
    </div>
  </SectionWrapper>
);

export default ProjectGallery;