import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnimatedBackground from "./components/AnimatedBackground";

// Pages
import NitishConstruction from "./components/NitishConstruction";  // ⭐ FIXED
import ContactForm from "./components/ContactForm";
import Services from "./pages/Services";
import AboutPage from "./pages/AboutPage";
import Career from "./pages/Career";
import LeadershipTeam from "./components/LeadershipTeam";
import ProfessionalTeam from "./components/ProfessionalTeam";

// Admin
import Dashboard from "./admin/Dashboard";
import Users from "./admin/Users";
import Payments from "./admin/Payments";
import Settings from "./admin/Settings";
import InvoiceList from "./admin/InvoiceList";

// Data
import { bgImages } from "./data/data";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <BrowserRouter>
      <div
        className={`relative min-h-screen flex flex-col font-sans transition-all duration-300 ${
          darkMode ? "dark bg-black text-white" : "text-black"
        }`}
      >
        {/* Global Background */}
        <AnimatedBackground images={bgImages} />

        {/* Navbar */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Page Content */}
        <main className="flex-grow pt-[80px] relative z-10">
          <Routes>
            {/* ⭐ HOMEPAGE FIXED */}
            <Route path="/" element={<NitishConstruction />} />

            {/* Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/services" element={<Services />} />
            <Route path="/team/leadership" element={<LeadershipTeam />} />
            <Route path="/team/professional" element={<ProfessionalTeam />} />
            <Route path="/career" element={<Career />} />

            {/* Admin */}
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/payments" element={<Payments />} />
            <Route path="/admin/settings" element={<Settings />} />
            <Route path="/admin/invoicelist" element={<InvoiceList />} />
          </Routes>
        </main>

        {/* ⭐ Global Footer */}
        <footer className="relative z-20">
          <Footer />
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
