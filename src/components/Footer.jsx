import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative bg-black/40 backdrop-blur-2xl border-t border-white/10
                 text-gray-200 py-14 px-6 md:px-20 shadow-[0_-10px_40px_rgba(0,0,0,0.4)]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* 🔹 Company Info */}
        <div>
          <h2 className="text-yellow-300 text-2xl font-bold mb-4">
            INDRAVOLT TECHNOLOGY
          </h2>
          <p className="text-sm mb-3 text-white/80">
            Civil Engineering Works & Govt. Contractors
          </p>

         <p className="text-sm text-gray-300 leading-relaxed">
  Sai Plaza Complex, Station Road, Tirora,<br />
  Gondia – 441911, Maharashtra
</p>

        </div>

        {/* 🔹 Discover Links */}
        <div>
          <h3 className="text-yellow-300 font-semibold mb-4">Discover</h3>
          <ul className="space-y-2 text-sm">
            {["Services", "Projects", "Clients", "About Us"].map((item, i) => (
              <motion.li
                key={i}
                whileHover={{ x: 6, scale: 1.05, color: "#fff" }}
                transition={{ type: "spring", stiffness: 200 }}
                className="cursor-pointer text-gray-300"
              >
                <a className="hover:text-yellow-300">{item}</a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* 🔹 Connect Links */}
        <div>
          <h3 className="text-yellow-300 font-semibold mb-4">Connect</h3>
          <ul className="space-y-2 text-sm">
            {[
              { text: "Contact Us", href: "/contact" },
              { text: "Support", href: "#" },
              { text: "Feedback", href: "#" },
              { text: "Careers", href: "/career" },
            ].map((item, i) => (
              <motion.li
                key={i}
                whileHover={{ x: 6, scale: 1.05, color: "#fff" }}
                transition={{ type: "spring", stiffness: 200 }}
                className="cursor-pointer text-gray-300"
              >
                <a href={item.href} className="hover:text-yellow-300">
                  {item.text}
                </a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* 🔹 Social Icons */}
        <div>
          <h3 className="text-yellow-300 font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-5 text-2xl">
            <motion.div whileHover={{ scale: 1.2 }}>
              <FaFacebook className="cursor-pointer hover:text-blue-500" />
            </motion.div>
            <motion.div whileHover={{ scale: 1.2 }}>
              <FaLinkedin className="cursor-pointer hover:text-blue-400" />
            </motion.div>
            <motion.div whileHover={{ scale: 1.2 }}>
              <FaXTwitter className="cursor-pointer hover:text-sky-400" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* 🔹 Footer Bottom Line */}
      <div className="border-t border-white/20 mt-10 pt-4 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} INDRAVOLT TECHNOLOGY. All rights reserved.
      </div>
    </motion.footer>
  );
};

export default Footer;
