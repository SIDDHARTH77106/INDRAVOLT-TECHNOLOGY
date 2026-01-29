import React, { useRef, useState, useEffect } from "react";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";
import { Phone, Mail, HomeIcon } from "lucide-react";

const ContactForm = () => {
  const form = useRef();

  const [bgIndex, setBgIndex] = useState(0);

  const bannerImages = [
    "/projects/bg1.jpg",
    "/projects/bg2.jpg",
    "/projects/bg3.jpg",
    "/projects/bg4.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bannerImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_zb4gp6i",
        "__ejs-test-mail-service__",
        form.current,
        "7_nvwFphwjy1zlOd0"
      )
      .then(() => {
        toast.success("✅ Message sent successfully!");
        form.current.reset();
      })
      .catch((error) => {
        toast.error("❌ Failed to send message: " + error.text);
      });
  };

  return (
    <div className="bg-white">
      <Toaster position="top-center" />

      {/* 🔁 Animated Background Banner */}
      <motion.div
        key={bgIndex}
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="relative h-[220px] w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${bannerImages[bgIndex]})` }}
      >
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-4xl font-bold tracking-wider uppercase">
            Contact Us
          </h1>
        </div>
      </motion.div>

      <div className="text-center mt-12 mb-8 px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
          We'd Love To Have A Coffee With You !!
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="container mx-auto px-4 flex flex-col md:flex-row gap-8 pb-16"
      >
        {/* 📞 Contact Info Cards */}
        <div className="md:w-1/2 space-y-6">
          {/* Phone */}
          <div className="flex items-start gap-4 bg-white shadow p-6 rounded-lg">
            <Phone className="text-yellow-600 w-6 h-6 mt-1" />
            <div>
              <h3 className="text-lg font-semibold">Phone</h3>
              <p>(+91) 9172686501</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4 bg-white shadow p-6 rounded-lg">
            <Mail className="text-yellow-600 w-6 h-6 mt-1" />
            <div>
              <h3 className="text-lg font-semibold">Email</h3>
              <p>info@indravolttech.com</p>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-start gap-4 bg-white shadow p-6 rounded-lg">
            <HomeIcon className="text-yellow-600 w-6 h-6 mt-1" />
            <div>
              <h3 className="text-lg font-semibold">Address</h3>
              <p>
                Abhiyanta Nagar, Tirora Road
                <br />
                Kudwa, Gondia – 441614
              </p>
            </div>
          </div>
        </div>

        {/* ✍️ Contact Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="md:w-1/2 bg-white shadow p-8 rounded-lg space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="user_name"
              required
              placeholder="Enter Your Name"
              className="border px-4 py-2 rounded outline-yellow-600"
            />
            <input
              type="email"
              name="user_email"
              required
              placeholder="Enter Your Email"
              className="border px-4 py-2 rounded outline-yellow-600"
            />
            <input
              type="text"
              name="user_subject"
              placeholder="Your Subject"
              className="border px-4 py-2 rounded outline-yellow-600"
            />
            <input
              type="text"
              name="user_phone"
              placeholder="Your Phone"
              className="border px-4 py-2 rounded outline-yellow-600"
            />
          </div>

          <textarea
            name="message"
            rows="4"
            required
            placeholder="Message..."
            className="w-full border px-4 py-3 rounded outline-yellow-600"
          />

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-yellow-600 hover:bg-yellow-700 text-white py-3 px-6 rounded shadow-md font-semibold uppercase tracking-wide transition-all duration-300"
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default ContactForm;
