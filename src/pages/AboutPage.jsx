import React from "react";
import { PhoneCall, MessageCircle } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";

const AboutPage = () => {
  return (
    <div className="relative text-white font-sans">
      {/* 🟨 HERO SECTION */}
      <SectionWrapper
        isFullScreen
        overlay="rgba(0, 0, 0, 0.4)"
        bgImage="/projects/bg2.jpg"
        id="about-hero"
      >
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-wide mb-4 text-yellow-400">
            ABOUT US
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto">
            Building excellence since 2019 — <span className="font-semibold text-yellow-300">Indravolt Technology</span> 
            combines vision, quality, and innovation to shape the future of infrastructure.
          </p>
        </div>
      </SectionWrapper>

      {/* 🧱 BRICK BY BRICK SECTION */}
      <SectionWrapper bgImage="/projects/Commercial-1-1000x500.jpg" overlay="rgba(0, 0, 0, 0.5)">
        <div className="grid md:grid-cols-2 gap-10 items-center text-gray-100">
          <div>
            <h2 className="text-4xl font-bold mb-4 text-yellow-400">
              BRICK– BY– BRICK
            </h2>
            <p className="text-lg leading-relaxed">
              <span className="font-semibold text-yellow-300">Indravolt Technology</span>, incorporated in 2000, is a premier developer in
              Maharashtra. With projects ranging from{" "}
              <span className="text-yellow-300 font-semibold">bridges</span>,{" "}
              <span className="text-yellow-300 font-semibold">roads</span>, and{" "}
              <span className="text-yellow-300 font-semibold">
                residential & commercial spaces
              </span>
              , we blend architectural finesse with cutting-edge technology.
            </p>
          </div>
          <img
            src="/projects/Commercial-1-1000x500.jpg"
            alt="Indravolt Technology Project"
            className="rounded-xl shadow-lg"
          />
        </div>
      </SectionWrapper>

      {/* ✨ MISSION & VISION */}
      <SectionWrapper overlay="rgba(0, 0, 0, 0.4)">
        <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-white/20">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-semibold mb-3 text-yellow-300">
                Our Mission
              </h3>
              <p className="text-gray-100 leading-relaxed">
                We aim to deliver affordable, high-quality spaces with unmatched
                workmanship. With deep-rooted determination, we strive for
                innovation, sustainability, and excellence in every square foot.
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-semibold mb-3 text-yellow-300">
                Our Vision
              </h3>
              <p className="text-gray-100 leading-relaxed">
                To become a benchmark of trust and reliability in the
                infrastructure world. 
                <span className="font-semibold text-yellow-300"> Indravolt Technology</span> 
                is committed to building tomorrow’s world — today.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* 📞 Floating Contact Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
        <a
          href="tel:+919321885998"
          className="bg-red-600 hover:bg-red-700 p-3 rounded-full shadow-lg transition-transform hover:scale-105"
          aria-label="Call Us"
        >
          <PhoneCall className="text-white w-6 h-6" />
        </a>
        <a
          href="https://wa.me/919321885998"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 p-3 rounded-full shadow-lg transition-transform hover:scale-105"
          aria-label="WhatsApp"
        >
          <MessageCircle className="text-white w-6 h-6" />
        </a>
      </div>
    </div>
  );
};

export default AboutPage;
