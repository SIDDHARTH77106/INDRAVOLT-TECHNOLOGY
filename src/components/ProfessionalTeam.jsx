import React from "react";
import { motion } from "framer-motion";

const professionals = [
  {
    name: "Ar. Mehul Kanakia & Ar. Dinal Vadodria",
    role: "Designing Architect",
  },
  {
    name: "Er. Jeegar Tanna & Ar. Mehul Kanakia",
    role: "Licensing Architect",
  },
  {
    name: "Unisteps Consulting Pvt Ltd",
    role: "RCC Consultant",
  },
  {
    name: "Adv. Urmil Jadhav",
    role: "Legal Advisor",
  },
  {
    name: "S K Mundra & Associates / Kiran Mehta & Co.",
    role: "Chartered Accountant",
  },
  {
    name: "Apex Enterprise",
    role: "Plumbing & Fire Fighting Contractor",
  },
  {
    name: "Aarkaybee Associates",
    role: "Development Manager",
  },
];

const ProfessionalTeam = () => {
  return (
    <section className="bg-[#1e2a38] text-white py-16 px-4 min-h-screen">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 uppercase">Professional Team</h2>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {professionals.map((pro, index) => (
            <motion.div
              key={index}
              className="bg-white/10 text-white rounded-md p-5 w-full max-w-sm shadow-lg hover:scale-105 transition duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <h3 className="text-lg font-semibold mb-1">{pro.name}</h3>
              <p className="text-sm text-orange-300 font-medium">{pro.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProfessionalTeam;