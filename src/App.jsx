import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Workshops from "./components/Workshops";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  // ✅ safe localStorage initialization
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-background text-textMain transition-colors duration-300 selection:bg-primary/30 selection:text-white">

      {/* Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Sections */}
      <Hero />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />

      {/* Two-column section */}
      <div className="bg-background">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 px-4">
          
          <div className="w-full lg:w-1/2">
            <Certifications />
          </div>

          <div className="w-full lg:w-1/2">
            <Workshops />
          </div>

        </div>
      </div>

      <Achievements />
      <Contact />
      <Footer />

    </div>
  );
}

export default App;