import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt, FaArrowRight } from "react-icons/fa";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // 🔗 Main Navigation Links
  const navLinks = [
    { to: "/", label: "HOME" },
    { to: "/about", label: "ABOUT US" },
    { to: "/project", label: "PORTFOLIO" },
    { to: "/services", label: "SERVICES" },
    { to: "/career", label: "CAREER" },
  ];

  // 🔗 Admin Panel Dropdown
  const adminLinks = [
    { to: "/admin", label: "Dashboard" },
    { to: "/admin/users", label: "Users" },
    { to: "/admin/payments", label: "Payments" },
    { to: "/admin/settings", label: "Settings" },
    { to: "/admin/invoicelist", label: "Invoices" },
  ];

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.05, duration: 0.3, ease: "easeOut" },
    }),
  };

  const handleHomeClick = () => {
    setOpen(false);
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full z-50 fixed top-0">
      {/* 🔝 Top Contact Bar */}
      <div className="bg-gray-100 text-sm py-2 px-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-gray-800">
          <FaEnvelope className="text-orange-600" />
          <span></span>
        </div>
        <div className="flex items-center gap-2 text-gray-800">
          <span></span>
        </div>
      </div>

      {/* 🔸 Main Navbar */}
      <motion.nav
        className={`${
          darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
        } shadow-md py-3 px-4 transition-all duration-300`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 80 }}
      >
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
          
          {/* 🏗 Logo Section */}
          <Link to="/" className="flex items-center gap-3" onClick={handleHomeClick}>
            <img
              src="/projects/nitish logo.png"
              alt="Indravolt Logo"
              className="h-12 w-12 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold">INDRAVOLT TECHNOLOGY</h1>
              <p className="text-xs italic text-gray-600">
                Architects, Interior Design & Valuer
              </p>
            </div>
          </Link>

          {/* 💻 Desktop Navigation */}
          <AnimatePresence>
            <motion.div
              key={open ? "open" : "closed"}
              className="hidden md:flex items-center gap-6 font-medium"
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  custom={index}
                  variants={linkVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <Link
                    to={link.to}
                    onClick={
                      link.to === "/" ? handleHomeClick : () => setOpen(false)
                    }
                    className={`transition hover:text-orange-500 ${
                      location.pathname === link.to
                        ? "text-orange-600 font-semibold"
                        : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* 📞 Contact Button */}
              <motion.div
                custom={navLinks.length}
                variants={linkVariants}
                whileHover={{ scale: 1.05 }}
              >
                <Link
                  to="/contact"
                  className="bg-gray-700 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-gray-800 transition"
                  onClick={() => setOpen(false)}
                >
                  CONTACT US <FaArrowRight />
                </Link>
              </motion.div>

              {/* 👥 Team Dropdown */}
              <div className="relative group">
                <span className="cursor-pointer hover:text-orange-500 transition">
                  Team ⬇
                </span>
                <div className="absolute top-6 left-0 w-44 bg-white text-black rounded-md shadow-lg p-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 z-50">
                  <Link
                    to="/team/leadership"
                    onClick={() => setOpen(false)}
                    className="block px-3 py-1 rounded hover:bg-blue-100 transition"
                  >
                    Leadership Team
                  </Link>
                  <Link
                    to="/team/professional"
                    onClick={() => setOpen(false)}
                    className="block px-3 py-1 rounded hover:bg-blue-100 transition"
                  >
                    Professional Team
                  </Link>
                </div>
              </div>

              {/* ⚙️ Admin Dropdown */}
              <div className="relative group">
                <span className="cursor-pointer hover:text-orange-500 transition">
                  Admin Panel ⬇
                </span>
                <div className="absolute top-6 left-0 w-44 bg-white text-black rounded-md shadow-lg p-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 z-50">
                  {adminLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.to}
                      onClick={() => setOpen(false)}
                      className="block px-3 py-1 rounded hover:bg-blue-100 transition"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* 🌙 Dark Mode Toggle */}
              <motion.button
                onClick={() => setDarkMode((prev) => !prev)}
                className="ml-2 px-3 py-1 rounded-md border border-gray-500 text-xs hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                {darkMode ? "☀️ Light" : "🌙 Dark"}
              </motion.button>
            </motion.div>
          </AnimatePresence>

          {/* 📱 Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              className="focus:outline-none p-1.5 rounded-md hover:bg-gray-200 transition"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* 📱 Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className={`md:hidden absolute w-full ${
              darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
            } shadow-lg py-4 flex flex-col items-center space-y-3 font-medium`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={
                  link.to === "/" ? handleHomeClick : () => setOpen(false)
                }
                className={`hover:text-orange-500 transition ${
                  location.pathname === link.to
                    ? "text-orange-600 font-semibold"
                    : ""
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              to="/contact"
              className="bg-gray-700 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-gray-800 transition"
              onClick={() => setOpen(false)}
            >
              CONTACT US <FaArrowRight />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
