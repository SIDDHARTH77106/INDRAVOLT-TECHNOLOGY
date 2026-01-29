import React from "react";
import { motion } from "framer-motion";

const teamMembers = [
  {
    name: "Mr. Nitish Mishra",
    role: "Founder",
    img: "/projects/Nitish .jpeg",
    desc:
      "Mr. Nitish Mishra, Founder of Indravolt Technology, brings strong leadership and technical excellence. With a clear vision and dedication, he drives innovation and high-quality project execution.",
  },
  {
    name: "Mr. Ronak Dhamecha",
    role: "Co-Founder",
    img: "/project/ronak.jpg",
    desc:
      "Mr. Ronak Dhamecha, Co-Founder, plays a key role in strategic operations, planning, and team coordination. His experience ensures smooth workflow and the long-term growth of Indravolt Technology.",
  },
  {
  name: "Mr. Siddharth Gautam",
  role: "Director",
  img: "/projects/sid.jpeg",
  desc:
    "Mr. Siddharth Gautam, Director, oversees project management, system architecture, and quality assurance. His technical skills and discipline ensure reliable and timely delivery.",
},


];

const LeadershipTeam = () => {
  return (
    <div className="bg-[#1e2a38] py-16 px-4 text-white min-h-screen">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4 uppercase">
          Leadership Team — INDRAVOLT TECHNOLOGY
        </h2>

        <p className="text-gray-300 mb-12 max-w-3xl mx-auto">
          Meet the core leadership of Indravolt Technology — a team committed to
          innovation, reliability, and excellence.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white/10 rounded-xl shadow-xl p-6 hover:scale-105 transition-transform"
            >
              <div className="flex flex-col items-center">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white mb-4"
                />
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-orange-300 mb-3 font-medium">
                  {member.role}
                </p>
                <p className="text-sm text-gray-300 text-justify leading-relaxed">
                  {member.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeadershipTeam;
