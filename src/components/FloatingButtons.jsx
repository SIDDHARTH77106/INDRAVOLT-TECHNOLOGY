import React from "react";
import { motion } from "framer-motion";

const FloatingButtons = () => (
  <div className="fixed bottom-6 right-6 flex flex-col items-center gap-3 z-50">
    <div className="group relative">
      <span className="absolute bottom-full mb-2 hidden group-hover:block text-xs bg-black text-white px-2 py-1 rounded">
        Call Us
      </span>
      <motion.a
        whileHover={{ rotate: 10, scale: 1.1 }}
        transition={{ type: "spring", stiffness: 300 }}
        href="tel:+919764773646"
        className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-full shadow-lg animate-bounce"
      >
        📞
      </motion.a>
    </div>
    <div className="group relative">
      <span className="absolute bottom-full mb-2 hidden group-hover:block text-xs bg-black text-white px-2 py-1 rounded">
        Chat on WhatsApp
      </span>
      <motion.a
        whileHover={{ rotate: -10, scale: 1.1 }}
        transition={{ type: "spring", stiffness: 300 }}
        href="https://wa.me/9172686501"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg animate-bounce delay-200"
      >
        💬
      </motion.a>
    </div>
  </div>
);

export default FloatingButtons;
