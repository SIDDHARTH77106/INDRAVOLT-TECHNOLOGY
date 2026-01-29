import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaTools, FaServer, FaEnvelope } from "react-icons/fa";

const bgImages = ["/projects/bg1.jpg", "/projects/bg2.jpg", "/projects/bg3.jpg", "/projects/bg4.jpg"];

const Settings = () => {
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen px-4 py-12 bg-gray-100">
      {/* 🔄 Background Image */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 z-0"
        style={{
          backgroundImage: `url(${bgImages[bgIndex]})`,
          opacity: 0.1,
          filter: "brightness(1)",
        }}
      />

      {/* 📃 Light Overlay */}
      <div className="absolute inset-0 bg-white/70 z-0 backdrop-blur-sm" />

      {/* ⚙️ Settings Panel */}
      <div className="relative z-10 max-w-5xl mx-auto grid sm:grid-cols-2 gap-8 bg-white shadow-xl rounded-3xl p-8 border border-gray-200">
        {/* 🧩 Setting Cards */}
        {[
          {
            icon: <FaServer className="text-blue-800 text-2xl" />,
            label: "Maintenance Mode",
            state: maintenanceMode,
            onClick: () => setMaintenanceMode(!maintenanceMode),
            buttonLabel: maintenanceMode ? "ON" : "OFF",
            buttonColor: maintenanceMode ? "bg-red-600" : "bg-blue-800",
          },
          {
            icon: <FaTools className="text-green-700 text-2xl" />,
            label: "Optimize System",
            onClick: () => alert("✅ System optimized!"),
            buttonLabel: "Run",
            buttonColor: "bg-green-600 hover:bg-green-700",
          },
          {
            icon: <FaEnvelope className="text-blue-700 text-2xl" />,
            label: "Support Email",
            staticValue: "support@jayconstruction.com",
          },
          {
            icon: <FaEnvelope className="text-blue-700 text-2xl" />,
            label: "Help Contact",
            staticValue: "+91 97647 73646",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="flex justify-between items-center p-6 bg-yellow-50 border border-yellow-100 rounded-xl shadow-md"
          >
            <div className="flex items-center space-x-4">
              {item.icon}
              <span className="font-semibold text-gray-800">{item.label}</span>
            </div>

            {item.staticValue ? (
              <span className="text-sm text-gray-700">{item.staticValue}</span>
            ) : (
              <button
                onClick={item.onClick}
                className={`text-white px-4 py-1 rounded-full text-sm font-medium ${item.buttonColor}`}
              >
                {item.buttonLabel}
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Settings;
