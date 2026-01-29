import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const dummyPayments = [
  { id: 1, name: "Aman Pratap Singh", amount: 2500, status: "Success", date: "2025-06-25" },
  { id: 2, name: "Anjali Singh", amount: 5000, status: "Pending", date: "2025-06-24" },
];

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

const Payments = () => {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 8000);
    return () => clearInterval(interval);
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

      {/* 🧾 Payments Table */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <motion.h2
          className="text-3xl font-bold text-green-800 mb-6 text-center"
          variants={fadeUp}
          custom={0.1}
        >
          Payments
        </motion.h2>

        <div className="overflow-x-auto">
          <motion.table
            className="w-full table-auto border border-gray-300 rounded-xl overflow-hidden text-sm"
            variants={fadeUp}
            custom={0.2}
          >
            <thead className="bg-green-100 text-green-900">
              <tr>
                <th className="p-3 border">#</th>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Amount</th>
                <th className="p-3 border">Status</th>
                <th className="p-3 border">Date</th>
              </tr>
            </thead>
            <tbody className="bg-white text-gray-800">
              {dummyPayments.map((pay, i) => (
                <motion.tr key={pay.id} variants={fadeUp} custom={0.3 + i * 0.1}>
                  <td className="p-3 border text-center">{pay.id}</td>
                  <td className="p-3 border">{pay.name}</td>
                  <td className="p-3 border">₹{pay.amount}</td>
                  <td className={`p-3 border font-medium ${
                    pay.status === "Success" ? "text-green-700" : "text-yellow-700"
                  }`}>
                    {pay.status}
                  </td>
                  <td className="p-3 border">{pay.date}</td>
                </motion.tr>
              ))}
            </tbody>
          </motion.table>
        </div>
      </motion.div>
    </div>
  );
};

export default Payments;
