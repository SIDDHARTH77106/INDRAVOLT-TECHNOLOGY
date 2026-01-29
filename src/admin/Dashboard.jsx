// src/admin/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Reuse background images like JayConstruction
const bgImages = [
  "/projects/bg1.jpg",
  "/projects/bg2.jpg",
  "/projects/bg3.jpg",
  "/projects/bg4.jpg",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Dashboard = () => {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen py-12 px-6 bg-gray-100">
      {/* 🔄 Background */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000"
        style={{
          backgroundImage: `url(${bgImages[bgIndex]})`,
          opacity: 0.4,
          filter: "brightness(0.9)",
        }}
      />
      <div className="absolute inset-0 bg-white/50 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/40 to-white/60 z-0" />

      {/* 🔳 Main Content */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <motion.h1
          className="text-4xl font-bold text-blue-800 mb-8 text-center"
          variants={fadeUp}
          custom={0.2}
        >
          Admin Dashboard
        </motion.h1>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={fadeUp}
          custom={0.3}
        >
          <motion.div
            className="bg-blue-100 text-blue-900 p-6 rounded-xl shadow-md hover:scale-105 transition"
            variants={fadeUp}
            custom={0.4}
          >
            <h3 className="text-lg font-semibold">User Data</h3>
            <p className="text-sm mt-2">Manage all registered users and roles.</p>
          </motion.div>

          <motion.div
            className="bg-green-100 text-green-900 p-6 rounded-xl shadow-md hover:scale-105 transition"
            variants={fadeUp}
            custom={0.5}
          >
            <h3 className="text-lg font-semibold">Payment Data</h3>
            <p className="text-sm mt-2">Track all payment history and transactions.</p>
          </motion.div>

          <motion.div
            className="bg-yellow-100 text-yellow-900 p-6 rounded-xl shadow-md hover:scale-105 transition"
            variants={fadeUp}
            custom={0.6}
          >
            <h3 className="text-lg font-semibold">GST Invoices</h3>
            <p className="text-sm mt-2">View, generate and send GST-based invoices.</p>
          </motion.div>

          <motion.div
            className="bg-red-100 text-red-900 p-6 rounded-xl shadow-md hover:scale-105 transition"
            variants={fadeUp}
            custom={0.7}
          >
            <h3 className="text-lg font-semibold">Settings</h3>
            <p className="text-sm mt-2">Update admin preferences and system configs.</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
