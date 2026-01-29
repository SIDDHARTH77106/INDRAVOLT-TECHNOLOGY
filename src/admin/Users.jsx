import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios"; // ✅ Axios for API calls

const bgImages = [
  "/projects/bg1.jpg",
  "/projects/bg2.jpg",
  "/projects/bg3.jpg",
  "/projects/bg4.jpg",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Users = () => {
  const [bgIndex, setBgIndex] = useState(0);
  const [users, setUsers] = useState([]); // ✅ backend users

  // 🔁 Background slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // 🔁 Fetch users from backend API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/users`);
        setUsers(res.data);
      } catch (err) {
        console.error("❌ Failed to fetch users:", err);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="relative min-h-screen py-12 px-4 bg-gray-100">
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

      {/* 🧾 Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <motion.h2
          className="text-3xl font-bold text-blue-800 mb-6 text-center"
          variants={fadeUp}
          custom={0.1}
        >
          User Inquiries
        </motion.h2>

        <div className="overflow-x-auto">
          <motion.table
            className="w-full table-auto border border-gray-300 rounded-xl overflow-hidden text-sm"
            variants={fadeUp}
            custom={0.2}
          >
            <thead className="bg-blue-100 text-blue-900">
              <tr>
                <th className="p-3 border">#</th>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Email</th>
                <th className="p-3 border">Message</th>
              </tr>
            </thead>
            <tbody className="bg-white text-gray-800">
              {users.map((user, i) => (
                <motion.tr key={user._id || i} variants={fadeUp} custom={0.3 + i * 0.1}>
                  <td className="p-3 border text-center">{i + 1}</td>
                  <td className="p-3 border">{user.name}</td>
                  <td className="p-3 border">{user.email}</td>
                  <td className="p-3 border">{user.message}</td>
                </motion.tr>
              ))}
            </tbody>
          </motion.table>
        </div>
      </motion.div>
    </div>
  );
};

export default Users;
